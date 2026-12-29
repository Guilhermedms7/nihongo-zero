import { describe, expect, it } from 'vitest';
import {
  buildReviewQueue,
  createSrsCard,
  isDue,
  isMastered,
  reviewXp,
  sanitizeSrsCards,
  scheduleReview,
} from './srs';
import { addDaysISO, computeNextStreak } from './dates';

const TODAY = '2026-12-28';

describe('scheduleReview', () => {
  it('cartão novo com "Bom" vence amanhã, depois em 3 dias', () => {
    const first = scheduleReview(undefined, 'good', TODAY);
    expect(first.intervalDays).toBe(1);
    expect(first.dueDate).toBe('2026-12-29');
    const second = scheduleReview(first, 'good', '2026-12-29');
    expect(second.intervalDays).toBe(3);
    expect(second.dueDate).toBe('2027-01-01');
    const third = scheduleReview(second, 'good', '2027-01-01');
    expect(third.intervalDays).toBe(8); // round(3 * 2.5)
  });

  it('"Errei" zera o intervalo, conta lapse e volta hoje', () => {
    const card = { ...createSrsCard(TODAY), intervalDays: 30, repetitions: 5 };
    const next = scheduleReview(card, 'again', TODAY);
    expect(next.intervalDays).toBe(0);
    expect(next.dueDate).toBe(TODAY);
    expect(next.lapses).toBe(1);
    expect(next.repetitions).toBe(0);
    expect(next.ease).toBeLessThan(card.ease);
  });

  it('"Fácil" espaça mais e sobe o ease; "Difícil" espaça pouco e desce', () => {
    const easy = scheduleReview(undefined, 'easy', TODAY);
    expect(easy.intervalDays).toBe(4);
    expect(easy.ease).toBeGreaterThan(2.5);
    const hard = scheduleReview(
      { ...createSrsCard(TODAY), intervalDays: 10, repetitions: 3 },
      'hard',
      TODAY
    );
    expect(hard.intervalDays).toBe(12);
    expect(hard.ease).toBeLessThan(2.5);
  });

  it('ease nunca cai abaixo de 1.3 e intervalo tem teto de 365 dias', () => {
    let card = createSrsCard(TODAY);
    for (let i = 0; i < 20; i++) card = scheduleReview(card, 'again', TODAY);
    expect(card.ease).toBe(1.3);
    let big = { ...createSrsCard(TODAY), intervalDays: 300, repetitions: 9 };
    big = scheduleReview(big, 'easy', TODAY);
    expect(big.intervalDays).toBeLessThanOrEqual(365);
  });
});

describe('isDue / isMastered / reviewXp', () => {
  it('cartão novo está vencido; futuro não', () => {
    expect(isDue(undefined, TODAY)).toBe(true);
    expect(isDue({ ...createSrsCard(TODAY), dueDate: '2026-12-29' }, TODAY)).toBe(false);
    expect(isDue({ ...createSrsCard(TODAY), dueDate: TODAY }, TODAY)).toBe(true);
  });

  it('XP só para cartão vencido/novo e nunca no "Errei" (anti-farm)', () => {
    expect(reviewXp(undefined, 'good', TODAY)).toBe(2);
    expect(reviewXp(undefined, 'easy', TODAY)).toBe(3);
    expect(reviewXp(undefined, 'again', TODAY)).toBe(0);
    const future = { ...createSrsCard(TODAY), dueDate: addDaysISO(TODAY, 5) };
    expect(reviewXp(future, 'good', TODAY)).toBe(0);
  });

  it('dominado a partir de 21 dias de intervalo', () => {
    expect(isMastered({ ...createSrsCard(TODAY), intervalDays: 21 })).toBe(true);
    expect(isMastered({ ...createSrsCard(TODAY), intervalDays: 20 })).toBe(false);
    expect(isMastered(undefined)).toBe(false);
  });
});

describe('sanitizeSrsCards', () => {
  it('descarta entradas inválidas e corrige valores absurdos', () => {
    const result = sanitizeSrsCards({
      ok: {
        intervalDays: 9999,
        ease: 0.5,
        repetitions: 3,
        lapses: -2,
        dueDate: '2027-01-01',
        lastReviewedDate: 'lixo',
      },
      semData: { intervalDays: 1 },
      naoObjeto: 42,
    });
    expect(Object.keys(result)).toEqual(['ok']);
    expect(result.ok.intervalDays).toBe(365);
    expect(result.ok.ease).toBe(1.3);
    expect(result.ok.lapses).toBe(0);
    expect(result.ok.lastReviewedDate).toBeNull();
  });

  it('retorna {} para entradas não-objeto', () => {
    expect(sanitizeSrsCards(null)).toEqual({});
    expect(sanitizeSrsCards('x')).toEqual({});
  });
});

describe('computeNextStreak', () => {
  it('primeiro estudo começa em 1', () => {
    expect(computeNextStreak(0, null, TODAY)).toEqual({
      streakDays: 1,
      lastStudyDate: TODAY,
    });
  });
  it('estudar de novo no mesmo dia mantém a ofensiva', () => {
    expect(computeNextStreak(5, TODAY, TODAY).streakDays).toBe(5);
  });
  it('estudar no dia seguinte soma 1 (inclusive virada de mês/ano)', () => {
    expect(computeNextStreak(5, '2026-12-27', TODAY).streakDays).toBe(6);
    expect(computeNextStreak(5, '2026-12-31', '2027-01-01').streakDays).toBe(6);
  });
  it('pular um dia zera para 1', () => {
    expect(computeNextStreak(9, '2026-12-25', TODAY).streakDays).toBe(1);
  });
});

describe('buildReviewQueue (teto de cartões novos/dia)', () => {
  const dueCard = { ...createSrsCard(TODAY), dueDate: '2026-12-20', lastReviewedDate: '2026-12-19' };
  const futureCard = { ...createSrsCard(TODAY), dueDate: '2027-01-05', lastReviewedDate: TODAY };
  const entries = [
    { id: 'novo-1', state: undefined },
    { id: 'vencido', state: dueCard },
    { id: 'novo-2', state: undefined },
    { id: 'novo-3', state: undefined },
    { id: 'futuro', state: futureCard },
  ];

  it('vencidos primeiro, novos só até o teto, futuros fora', () => {
    expect(buildReviewQueue(entries, TODAY, { newCardsLimit: 2 })).toEqual([
      'vencido',
      'novo-1',
      'novo-2',
    ]);
  });

  it('desconta os novos já apresentados hoje', () => {
    expect(
      buildReviewQueue(entries, TODAY, { newCardsLimit: 2, newCardsIntroducedToday: 2 })
    ).toEqual(['vencido']);
    expect(
      buildReviewQueue(entries, TODAY, { newCardsLimit: 2, newCardsIntroducedToday: 99 })
    ).toEqual(['vencido']);
  });

  it('"praticar tudo" ignora vencimento e teto', () => {
    const queue = buildReviewQueue(entries, TODAY, { practiceAll: true, newCardsLimit: 0 });
    expect(queue).toHaveLength(5);
    expect(queue).toContain('futuro');
  });
});
