import { describe, expect, it } from 'vitest';
import { kanjiUnlockLabel, unlockedKanji } from './kanjiUnlock';
import { KANJI_LIST } from '../data/kanjiData';
import { ALL_LESSONS, N5_LESSONS } from '../data/modulesData';

describe('kanjiUnlock', () => {
  it('sem progresso, nenhum kanji desbloqueado (nada cobrado antes de apresentado)', () => {
    expect(unlockedKanji([])).toHaveLength(0);
  });

  it('desbloqueio cresce com a trilha e cobre todos os 297 no fim', () => {
    const n5 = unlockedKanji(N5_LESSONS.map((l) => l.id));
    expect(n5.length).toBeGreaterThan(0);
    expect(n5.every((k) => k.level === 'n5')).toBe(true);
    const all = unlockedKanji(ALL_LESSONS.map((l) => l.id));
    expect(all).toHaveLength(KANJI_LIST.length);
  });

  it('rótulo de apresentação nomeia seção e módulo', () => {
    for (const kanji of KANJI_LIST) {
      expect(kanjiUnlockLabel(kanji)).toMatch(/^Seção [12] · N[45] · Módulo \d+$/);
    }
  });
});
