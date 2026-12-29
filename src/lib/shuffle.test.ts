import { describe, expect, it } from 'vitest';
import { seededShuffle } from './shuffle';

const OPTIONS = [
  { id: 'correta', isCorrect: true },
  { id: 'errada-1', isCorrect: false },
  { id: 'errada-2', isCorrect: false },
  { id: 'errada-3', isCorrect: false },
];

describe('seededShuffle', () => {
  it('é estável: mesma seed gera sempre a mesma ordem (errar não reordena)', () => {
    const first = seededShuffle(OPTIONS, 'sessao-x:ex-1').map((o) => o.id);
    for (let i = 0; i < 10; i++) {
      expect(seededShuffle(OPTIONS, 'sessao-x:ex-1').map((o) => o.id)).toEqual(first);
    }
  });

  it('não muta a lista original e preserva todos os itens/ids', () => {
    const shuffled = seededShuffle(OPTIONS, 'sessao-x:ex-1');
    expect(OPTIONS.map((o) => o.id)).toEqual(['correta', 'errada-1', 'errada-2', 'errada-3']);
    expect(shuffled.map((o) => o.id).sort()).toEqual(
      ['correta', 'errada-1', 'errada-2', 'errada-3'].sort()
    );
  });

  it('distribui a correta por todas as posições (não fica na 1ª)', () => {
    const positions = [0, 0, 0, 0];
    const sessions = 4000;
    for (let i = 0; i < sessions; i++) {
      const shuffled = seededShuffle(OPTIONS, `sessao-${i}:ex-1`);
      positions[shuffled.findIndex((o) => o.isCorrect)] += 1;
    }
    // Esperado ~25% em cada posição; margem larga só para pegar viés real.
    for (const count of positions) {
      expect(count / sessions).toBeGreaterThan(0.2);
      expect(count / sessions).toBeLessThan(0.3);
    }
  });

  it('seeds diferentes (nova entrada na lição) variam a ordem', () => {
    const orders = new Set<string>();
    for (let i = 0; i < 50; i++) {
      orders.add(seededShuffle(OPTIONS, `sessao-${i}:ex-1`).map((o) => o.id).join(','));
    }
    expect(orders.size).toBeGreaterThan(10);
  });

  it('lida com listas vazias e de um item', () => {
    expect(seededShuffle([], 's')).toEqual([]);
    expect(seededShuffle(['a'], 's')).toEqual(['a']);
  });
});
