import { describe, expect, it } from 'vitest';
import { computeAchievements } from './achievements';
import { createDefaultProgress } from '../context/ProgressContext';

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
    expect(byId['vinte-quatro-licoes'].unlocked).toBe(false);
    expect(byId['streak-7'].unlocked).toBe(true);
    expect(byId['xp-1000'].unlocked).toBe(true);
    expect(byId['revisoes-50'].unlocked).toBe(true);
    expect(byId['revisoes-200'].unlocked).toBe(false);
  });
});
