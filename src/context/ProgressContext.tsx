import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { RomajiMode, ThemeMode, UserProgress } from '../types';
import { LESSON_BY_ID, MODULE_BY_ID } from '../data/modulesData';
import { KANA_BY_ID } from '../data/kanaData';
import { VOCAB_BY_ID } from '../data/vocabularyData';

const STORAGE_KEY = 'nihongo_zero_progress_v1';

function getTodayLocalISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayLocalISO(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getDefaultTheme(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function createDefaultProgress(): UserProgress {
  return {
    version: 1,
    completedLessons: [],
    completedDialogues: [],
    masteredKana: [],
    unlockedVocab: [],
    xp: 0,
    streakDays: 0,
    lastStudyDate: null,
    romajiMode: 'always',
    theme: getDefaultTheme(),
    reviewedFlashcardsCount: 0,
  };
}

function sanitizeProgress(raw: unknown): UserProgress | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  if (!Array.isArray(obj.completedLessons) || !Array.isArray(obj.masteredKana)) {
    return null;
  }

  const lessonIds = new Set(Object.keys(LESSON_BY_ID));
  const dialogueIds = new Set(
    Object.values(MODULE_BY_ID).map((module) => module.miniDialogue.id)
  );
  const kanaChars = new Set(Object.values(KANA_BY_ID).map((kana) => kana.char));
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
  const lastStudyDate =
    typeof obj.lastStudyDate === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(obj.lastStudyDate)
      ? obj.lastStudyDate
      : null;

  return {
    version: 1,
    completedLessons: stringArray(obj.completedLessons, lessonIds),
    completedDialogues: stringArray(obj.completedDialogues, dialogueIds),
    masteredKana: stringArray(obj.masteredKana, kanaChars),
    unlockedVocab: stringArray(obj.unlockedVocab, vocabIds),
    xp: nonNegativeInteger(obj.xp),
    streakDays: nonNegativeInteger(obj.streakDays),
    lastStudyDate,
    romajiMode: obj.romajiMode === 'smart' ? 'smart' : 'always',
    theme: obj.theme === 'dark' ? 'dark' : 'light',
    reviewedFlashcardsCount: nonNegativeInteger(obj.reviewedFlashcardsCount),
  };
}

function computeNextStreak(currentStreak: number, lastStudyDate: string | null): {
  streakDays: number;
  lastStudyDate: string;
} {
  const today = getTodayLocalISO();
  if (lastStudyDate === today) {
    return { streakDays: Math.max(1, currentStreak), lastStudyDate: today };
  }
  const yesterday = getYesterdayLocalISO();
  if (lastStudyDate === yesterday) {
    return { streakDays: currentStreak + 1, lastStudyDate: today };
  }
  return { streakDays: 1, lastStudyDate: today };
}

interface ProgressContextValue {
  progress: UserProgress;
  completeLesson: (lessonId: string) => { xpGained: number; newlyUnlockedKana: string[] };
  completeDialogue: (dialogueId: string) => { xpGained: number };
  toggleMasteredKana: (kanaChar: string) => void;
  setRomajiMode: (mode: RomajiMode) => void;
  toggleRomajiMode: () => void;
  toggleTheme: () => void;
  recordFlashcardReview: () => void;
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

  const completeLesson = useCallback((lessonId: string) => {
    const lesson = LESSON_BY_ID[lessonId];
    if (!lesson) return { xpGained: 0, newlyUnlockedKana: [] };

    const alreadyDone = progress.completedLessons.includes(lessonId);
    const xpGained = alreadyDone ? 15 : lesson.xpReward;
    const kanaCharsFromLesson = lesson.unlockedKanaIds
      .map((id) => KANA_BY_ID[id]?.char)
      .filter((c): c is string => Boolean(c));
    const newlyUnlockedKana = kanaCharsFromLesson.filter(
      (c) => !progress.masteredKana.includes(c)
    );

    setProgress((prev) => {
      const lessonAlreadyDone = prev.completedLessons.includes(lessonId);
      const gained = lessonAlreadyDone ? 15 : lesson.xpReward;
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

  const completeDialogue = useCallback((dialogueId: string) => {
    const xpGained = progress.completedDialogues.includes(dialogueId) ? 15 : 80;
    setProgress((prev) => {
      const alreadyDone = prev.completedDialogues.includes(dialogueId);
      const gained = alreadyDone ? 15 : 80;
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
    setProgress((prev) => ({ ...prev, romajiMode: mode }));
  }, []);

  const toggleRomajiMode = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      romajiMode: prev.romajiMode === 'always' ? 'smart' : 'always',
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const recordFlashcardReview = useCallback(() => {
    setProgress((prev) => {
      const streakInfo = computeNextStreak(prev.streakDays, prev.lastStudyDate);
      return {
        ...prev,
        reviewedFlashcardsCount: prev.reviewedFlashcardsCount + 1,
        xp: prev.xp + 2,
        streakDays: streakInfo.streakDays,
        lastStudyDate: streakInfo.lastStudyDate,
      };
    });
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
