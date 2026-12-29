import { describe, expect, it } from 'vitest';
import { computeAchievements } from './achievements';
import { createDefaultProgress } from '../context/ProgressContext';
import { ALL_LESSONS, N4_LESSONS, N5_LESSONS } from '../data/modulesData';

describe('computeAchievements', () => {
  it('progresso zerado não desbloqueia nada', () => {
    const all = computeAchievements(createDefaultProgress());
    expect(all.every((a) => !a.unlocked)).toBe(true);
    expect(all.length).toBeGreaterThanOrEqual(10);
  });

  it('desbloqueia conforme os marcos são atingidos', () => {
    const progress = {
      ...createDefaultProgress(),
      completedLessons: Array.from({ length: 12 }, (_, i) => `licao-${i}`),
      streakDays: 7,
      xp: 1500,
      reviewedFlashcardsCount: 60,
    };
    const byId = Object.fromEntries(computeAchievements(progress).map((a) => [a.id, a]));
    expect(byId['primeira-licao'].unlocked).toBe(true);
    expect(byId['doze-licoes'].unlocked).toBe(true);
    expect(byId['trinta-licoes'].unlocked).toBe(false);
    expect(byId['streak-7'].unlocked).toBe(true);
    expect(byId['xp-1000'].unlocked).toBe(true);
    expect(byId['revisoes-50'].unlocked).toBe(true);
    expect(byId['revisoes-200'].unlocked).toBe(false);
  });
  it('conquista final do N5 deriva das lições N5 e a total só existe com N4', () => {
    const byId = Object.fromEntries(
      computeAchievements(createDefaultProgress()).map((a) => [a.id, a])
    );
    expect(byId['trinta-licoes'].target).toBe(N5_LESSONS.length);
    if (N4_LESSONS.length === 0) {
      expect(byId['todas-licoes']).toBeUndefined();
    } else {
      expect(byId['todas-licoes'].target).toBe(ALL_LESSONS.length);
    }

    // Completar só o N5 desbloqueia a conquista N5, não a total (se houver N4).
    const n5Done = {
      ...createDefaultProgress(),
      completedLessons: N5_LESSONS.map((l) => l.id),
    };
    const after = Object.fromEntries(computeAchievements(n5Done).map((a) => [a.id, a]));
    expect(after['trinta-licoes'].unlocked).toBe(true);
    expect(after['trinta-licoes'].current).toBe(N5_LESSONS.length);
    if (N4_LESSONS.length > 0) {
      expect(after['todas-licoes'].unlocked).toBe(false);
    }
  });
});
