import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { ReviewGrade, RomajiMode, ThemeMode, UserProgress } from '../types';
import { computeNextStreak, isValidISODate, todayLocalISO } from '../lib/dates';
import { reviewXp, sanitizeSrsCards, scheduleReview } from '../lib/srs';
import { LESSON_BY_ID, MODULE_BY_ID } from '../data/modulesData';
import { KANA_BY_ID } from '../data/kanaData';
import { ADVANCED_KANA_BY_ID, ADVANCED_KANA_LIST } from '../data/kanaAdvanced';
import { VOCAB_BY_ID } from '../data/vocabularyData';

const STORAGE_KEY = 'nihongo_zero_progress_v1';

function getDefaultTheme(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

/** XP com custo de erro: cada erro tira 10% da recompensa, piso de 50%. */
export function xpAfterMistakes(baseXp: number, mistakes: number): number {
  const safeMistakes = Math.max(0, Math.floor(mistakes) || 0);
  return Math.max(Math.ceil(baseXp / 2), Math.round(baseXp * (1 - 0.1 * safeMistakes)));
}

export function createDefaultProgress(): UserProgress {
  return {
    version: 2,
    completedLessons: [],
    completedDialogues: [],
    masteredKana: [],
    unlockedVocab: [],
    xp: 0,
    streakDays: 0,
    lastStudyDate: null,
    // Novo usuário começa no Inteligente: romaji some conforme domina os kana.
    romajiMode: 'smart',
    romajiModeChosen: true,
    theme: getDefaultTheme(),
    reviewedFlashcardsCount: 0,
    srsCards: {},
    dailyReviewGoal: 10,
    reviewsToday: null,
    newCardsToday: null,
  };
}

export function sanitizeProgress(raw: unknown): UserProgress | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  if (!Array.isArray(obj.completedLessons) || !Array.isArray(obj.masteredKana)) {
    return null;
  }

  const lessonIds = new Set(Object.keys(LESSON_BY_ID));
  const dialogueIds = new Set(
    Object.values(MODULE_BY_ID).map((module) => module.miniDialogue.id)
  );
  const kanaChars = new Set([
    ...Object.values(KANA_BY_ID).map((kana) => kana.char),
    ...ADVANCED_KANA_LIST.map((kana) => kana.char),
  ]);
  const vocabIds = new Set(Object.keys(VOCAB_BY_ID));
  const stringArray = (value: unknown, knownIds: Set<string>): string[] =>
    Array.isArray(value)
      ? Array.from(new Set(value.filter((item): item is string =>
          typeof item === 'string' && knownIds.has(item))))
      : [];
  const nonNegativeInteger = (value: unknown): number =>
    typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value) && value >= 0
      ? value
      : 0;
  const lastStudyDate = isValidISODate(obj.lastStudyDate) ? obj.lastStudyDate : null;

  const reviewsTodayRaw = obj.reviewsToday as Record<string, unknown> | null;
  const reviewsToday =
    reviewsTodayRaw && isValidISODate(reviewsTodayRaw.date)
      ? { date: reviewsTodayRaw.date, count: nonNegativeInteger(reviewsTodayRaw.count) }
      : null;
  const newCardsTodayRaw = obj.newCardsToday as Record<string, unknown> | null;
  const newCardsToday =
    newCardsTodayRaw && isValidISODate(newCardsTodayRaw.date)
      ? { date: newCardsTodayRaw.date, count: nonNegativeInteger(newCardsTodayRaw.count) }
      : null;
  const dailyReviewGoal =
    typeof obj.dailyReviewGoal === 'number' &&
    Number.isInteger(obj.dailyReviewGoal) &&
    obj.dailyReviewGoal >= 1 &&
    obj.dailyReviewGoal <= 200
      ? obj.dailyReviewGoal
      : 10;

  return {
    version: 2,
    completedLessons: stringArray(obj.completedLessons, lessonIds),
    completedDialogues: stringArray(obj.completedDialogues, dialogueIds),
    masteredKana: stringArray(obj.masteredKana, kanaChars),
    unlockedVocab: stringArray(obj.unlockedVocab, vocabIds),
    xp: nonNegativeInteger(obj.xp),
    streakDays: nonNegativeInteger(obj.streakDays),
    lastStudyDate,
    // Migração única: progresso antigo com 'always' (padrão herdado, sem
    // escolha registrada) passa para 'smart'. Quem escolher 'always'
    // depois disso tem a escolha preservada (romajiModeChosen).
    romajiMode:
      obj.romajiMode === 'never'
        ? 'never'
        : obj.romajiMode === 'always' && obj.romajiModeChosen === true
          ? 'always'
          : 'smart',
    romajiModeChosen: true,
    theme: obj.theme === 'dark' ? 'dark' : 'light',
    reviewedFlashcardsCount: nonNegativeInteger(obj.reviewedFlashcardsCount),
    // Migração v1 -> v2: progresso antigo não tem SRS/meta; começa vazio.
    srsCards: sanitizeSrsCards(obj.srsCards),
    dailyReviewGoal,
    reviewsToday,
    newCardsToday,
  };
}

interface ProgressContextValue {
  progress: UserProgress;
  completeLesson: (lessonId: string, mistakes?: number) => { xpGained: number; newlyUnlockedKana: string[] };
  completeDialogue: (dialogueId: string, mistakes?: number) => { xpGained: number };
  toggleMasteredKana: (kanaChar: string) => void;
  setRomajiMode: (mode: RomajiMode) => void;
  toggleRomajiMode: () => void;
  toggleTheme: () => void;
  recordFlashcardReview: (cardId?: string, grade?: ReviewGrade) => { xpGained: number };
  setDailyReviewGoal: (goal: number) => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonText: string) => { success: boolean; message: string };
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = sanitizeProgress(JSON.parse(saved));
        if (parsed) return parsed;
      }
    } catch {
      // Fallback silencioso para estado inicial
    }
    return createDefaultProgress();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignora erro caso armazenamento esteja cheio/restrito
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const completeLesson = useCallback((lessonId: string, mistakes = 0) => {
    const lesson = LESSON_BY_ID[lessonId];
    if (!lesson) return { xpGained: 0, newlyUnlockedKana: [] };

    const alreadyDone = progress.completedLessons.includes(lessonId);
    const xpGained = xpAfterMistakes(alreadyDone ? 15 : lesson.xpReward, mistakes);
    const kanaCharsFromLesson = lesson.unlockedKanaIds
      .map((id) => (KANA_BY_ID[id] ?? ADVANCED_KANA_BY_ID[id])?.char)
      .filter((c): c is string => Boolean(c));
    const newlyUnlockedKana = kanaCharsFromLesson.filter(
      (c) => !progress.masteredKana.includes(c)
    );

    setProgress((prev) => {
      const lessonAlreadyDone = prev.completedLessons.includes(lessonId);
      const gained = xpAfterMistakes(lessonAlreadyDone ? 15 : lesson.xpReward, mistakes);
      const nextMasteredKana = Array.from(new Set([...prev.masteredKana, ...kanaCharsFromLesson]));
      const nextVocab = Array.from(new Set([...prev.unlockedVocab, ...lesson.unlockedVocabIds]));
      const nextCompleted = lessonAlreadyDone
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];

      const streakInfo = computeNextStreak(prev.streakDays, prev.lastStudyDate);

      return {
        ...prev,
        completedLessons: nextCompleted,
        masteredKana: nextMasteredKana,
        unlockedVocab: nextVocab,
        xp: prev.xp + gained,
        streakDays: streakInfo.streakDays,
        lastStudyDate: streakInfo.lastStudyDate,
      };
    });

    return { xpGained, newlyUnlockedKana };
  }, [progress.completedLessons, progress.masteredKana]);

  const completeDialogue = useCallback((dialogueId: string, mistakes = 0) => {
    const xpGained = xpAfterMistakes(progress.completedDialogues.includes(dialogueId) ? 15 : 80, mistakes);
    setProgress((prev) => {
      const alreadyDone = prev.completedDialogues.includes(dialogueId);
      const gained = xpAfterMistakes(alreadyDone ? 15 : 80, mistakes);
      const streakInfo = computeNextStreak(prev.streakDays, prev.lastStudyDate);
      return {
        ...prev,
        completedDialogues: alreadyDone
          ? prev.completedDialogues
          : [...prev.completedDialogues, dialogueId],
        xp: prev.xp + gained,
        streakDays: streakInfo.streakDays,
        lastStudyDate: streakInfo.lastStudyDate,
      };
    });
    return { xpGained };
  }, [progress.completedDialogues]);

  const toggleMasteredKana = useCallback((kanaChar: string) => {
    setProgress((prev) => {
      const exists = prev.masteredKana.includes(kanaChar);
      const nextMastered = exists
        ? prev.masteredKana.filter((c) => c !== kanaChar)
        : [...prev.masteredKana, kanaChar];
      return {
        ...prev,
        masteredKana: nextMastered,
      };
    });
  }, []);

  const setRomajiMode = useCallback((mode: RomajiMode) => {
    setProgress((prev) => ({ ...prev, romajiMode: mode, romajiModeChosen: true }));
  }, []);

  const toggleRomajiMode = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      // Ciclo do botão do topo: Sempre -> Inteligente -> Nunca -> Sempre.
      romajiModeChosen: true,
      romajiMode:
        prev.romajiMode === 'always'
          ? 'smart'
          : prev.romajiMode === 'smart'
            ? 'never'
            : 'always',
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const recordFlashcardReview = useCallback(
    (cardId?: string, grade: ReviewGrade = 'good') => {
      const today = todayLocalISO();
      const xpGained = cardId
        ? reviewXp(progress.srsCards[cardId], grade, today)
        : 2;
      setProgress((prev) => {
        const previousCard = cardId ? prev.srsCards[cardId] : undefined;
        const streakInfo = computeNextStreak(prev.streakDays, prev.lastStudyDate, today);
        return {
          ...prev,
          reviewedFlashcardsCount: prev.reviewedFlashcardsCount + 1,
          xp: prev.xp + xpGained,
          streakDays: streakInfo.streakDays,
          lastStudyDate: streakInfo.lastStudyDate,
          srsCards: cardId
            ? { ...prev.srsCards, [cardId]: scheduleReview(previousCard, grade, today) }
            : prev.srsCards,
          reviewsToday:
            prev.reviewsToday?.date === today
              ? { date: today, count: prev.reviewsToday.count + 1 }
              : { date: today, count: 1 },
          // Teto de cartões novos/dia: conta a primeira apresentação.
          newCardsToday:
            cardId && (!previousCard || previousCard.lastReviewedDate === null)
              ? prev.newCardsToday?.date === today
                ? { date: today, count: prev.newCardsToday.count + 1 }
                : { date: today, count: 1 }
              : prev.newCardsToday ?? null,
        };
      });
      return { xpGained };
    },
    [progress.srsCards]
  );

  const setDailyReviewGoal = useCallback((goal: number) => {
    const clamped = Math.min(200, Math.max(1, Math.round(goal) || 10));
    setProgress((prev) => ({ ...prev, dailyReviewGoal: clamped }));
  }, []);

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        app: 'nihongo-zero',
        exportedAt: new Date().toISOString(),
        progress,
      },
      null,
      2
    );
  }, [progress]);

  const importBackupJson = useCallback((jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as Record<string, unknown>;
      const candidate = parsed.progress ? parsed.progress : parsed;
      const valid = sanitizeProgress(candidate);
      if (!valid) {
        return {
          success: false,
          message: 'Arquivo JSON inválido. Verifique se é um backup exportado pelo Nihongo Zero.',
        };
      }
      setProgress(valid);
      return {
        success: true,
        message: 'Progresso restaurado com sucesso! Bom retorno aos estudos!',
      };
    } catch {
      return {
        success: false,
        message: 'Não foi possível ler o arquivo JSON. Verifique o formato do arquivo.',
      };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...createDefaultProgress(),
      theme: prev.theme,
    }));
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        completeLesson,
        completeDialogue,
        toggleMasteredKana,
        setRomajiMode,
        toggleRomajiMode,
        toggleTheme,
        recordFlashcardReview,
        setDailyReviewGoal,
        exportBackupJson,
        importBackupJson,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress deve ser utilizado dentro de um ProgressProvider');
  }
  return ctx;
}
