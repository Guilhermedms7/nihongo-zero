import { describe, expect, it } from 'vitest';
import { createDefaultProgress, sanitizeProgress, xpAfterMistakes } from './ProgressContext';

describe('sanitizeProgress', () => {
  it('migra progresso v1 (sem SRS/meta) sem quebrar', () => {
    const v1 = {
      version: 1,
      completedLessons: ['m1-l1'],
      completedDialogues: ['diag-mod-1'],
      masteredKana: ['あ', 'か'],
      unlockedVocab: ['v-ai'],
      xp: 120,
      streakDays: 3,
      lastStudyDate: '2026-12-27',
      romajiMode: 'smart',
      theme: 'dark',
      reviewedFlashcardsCount: 7,
    };
    const result = sanitizeProgress(v1);
    expect(result).not.toBeNull();
    expect(result!.version).toBe(2);
    expect(result!.completedLessons).toEqual(['m1-l1']);
    expect(result!.xp).toBe(120);
    expect(result!.srsCards).toEqual({});
    expect(result!.dailyReviewGoal).toBe(10);
    expect(result!.reviewsToday).toBeNull();
  });

  it('preserva SRS e meta válidos da v2', () => {
    const v2 = {
      ...createDefaultProgress(),
      srsCards: {
        'fc-kana-h-a': {
          intervalDays: 3,
          ease: 2.5,
          repetitions: 2,
          lapses: 0,
          dueDate: '2027-01-01',
          lastReviewedDate: '2026-12-29',
        },
      },
      dailyReviewGoal: 20,
      reviewsToday: { date: '2026-12-28', count: 4 },
    };
    const result = sanitizeProgress(v2);
    expect(result!.srsCards['fc-kana-h-a'].intervalDays).toBe(3);
    expect(result!.dailyReviewGoal).toBe(20);
    expect(result!.reviewsToday).toEqual({ date: '2026-12-28', count: 4 });
  });

  it('descarta ids desconhecidos, duplicados e valores inválidos', () => {
    const result = sanitizeProgress({
      completedLessons: ['m1-l1', 'm1-l1', 'licao-inventada', 42],
      masteredKana: ['あ', 'X'],
      unlockedVocab: ['v-ai', 'v-inventado'],
      xp: -50,
      streakDays: 2.5,
      lastStudyDate: 'ontem',
      romajiMode: 'turbo',
      theme: 'azul',
      dailyReviewGoal: 99999,
    });
    expect(result!.completedLessons).toEqual(['m1-l1']);
    expect(result!.masteredKana).toEqual(['あ']);
    expect(result!.unlockedVocab).toEqual(['v-ai']);
    expect(result!.xp).toBe(0);
    expect(result!.streakDays).toBe(0);
    expect(result!.lastStudyDate).toBeNull();
    expect(result!.romajiMode).toBe('smart'); // novo padrão p/ valor inválido
    expect(result!.dailyReviewGoal).toBe(10);
  });

  it('novo usuário começa no romaji Inteligente; preferência salva é mantida', () => {
    expect(createDefaultProgress().romajiMode).toBe('smart');
    const base = {
      completedLessons: [],
      masteredKana: [],
    };
    // 'always' herdado sem escolha registrada migra para 'smart' uma vez;
    // 'always' escolhido explicitamente é preservado.
    expect(sanitizeProgress({ ...base, romajiMode: 'always' })!.romajiMode).toBe('smart');
    expect(
      sanitizeProgress({ ...base, romajiMode: 'always', romajiModeChosen: true })!.romajiMode
    ).toBe('always');
    expect(sanitizeProgress({ ...base, romajiMode: 'never' })!.romajiMode).toBe('never');
    expect(sanitizeProgress({ ...base })!.romajiMode).toBe('smart');
  });

  it('migra progresso sem newCardsToday e sanitiza o campo quando presente', () => {
    const base = { completedLessons: [], masteredKana: [] };
    expect(sanitizeProgress(base)!.newCardsToday).toBeNull();
    expect(
      sanitizeProgress({ ...base, newCardsToday: { date: '2026-12-28', count: 5 } })!
        .newCardsToday
    ).toEqual({ date: '2026-12-28', count: 5 });
    expect(
      sanitizeProgress({ ...base, newCardsToday: { date: 'lixo', count: 5 } })!.newCardsToday
    ).toBeNull();
  });

  it('retorna null para lixo', () => {
    expect(sanitizeProgress(null)).toBeNull();
    expect(sanitizeProgress('progresso')).toBeNull();
    expect(sanitizeProgress({})).toBeNull();
  });
});

describe('xpAfterMistakes', () => {
  it('sem erro mantém o XP; cada erro tira 10% com piso de 50%', () => {
    expect(xpAfterMistakes(100, 0)).toBe(100);
    expect(xpAfterMistakes(100, 1)).toBe(90);
    expect(xpAfterMistakes(100, 3)).toBe(70);
    expect(xpAfterMistakes(100, 9)).toBe(50);
    expect(xpAfterMistakes(15, 2)).toBe(12);
  });
});
