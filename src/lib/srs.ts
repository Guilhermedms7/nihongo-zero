import { ReviewGrade, SrsCardState } from '../types';
import { addDaysISO, isValidISODate, todayLocalISO } from './dates';

/**
 * Repetição espaçada simplificada (inspirada no SM-2):
 * - again (Errei): volta hoje, intervalo zera, ease cai.
 * - hard (Difícil): intervalo curto (1 dia ou ×1.2).
 * - good (Bom): 1 → 3 → intervalo × ease.
 * - easy (Fácil): 4 dias de cara, depois intervalo × ease × 1.3.
 */

export const MIN_EASE = 1.3;
export const DEFAULT_EASE = 2.5;
export const MAX_INTERVAL_DAYS = 365;

export function createSrsCard(today: string = todayLocalISO()): SrsCardState {
  return {
    intervalDays: 0,
    ease: DEFAULT_EASE,
    repetitions: 0,
    lapses: 0,
    dueDate: today,
    lastReviewedDate: null,
  };
}

export function isDue(card: SrsCardState | undefined, today: string = todayLocalISO()): boolean {
  if (!card) return true; // cartão novo entra na fila
  return card.dueDate <= today;
}

export function isNewCard(card: SrsCardState | undefined): boolean {
  return !card || card.lastReviewedDate === null;
}

/** Cartão "dominado" para fins de estatística: intervalo de pelo menos 21 dias. */
export function isMastered(card: SrsCardState | undefined): boolean {
  return !!card && card.intervalDays >= 21;
}

export function scheduleReview(
  previous: SrsCardState | undefined,
  grade: ReviewGrade,
  today: string = todayLocalISO()
): SrsCardState {
  const card = previous ?? createSrsCard(today);
  let { intervalDays, ease, repetitions, lapses } = card;

  switch (grade) {
    case 'again':
      lapses += 1;
      repetitions = 0;
      intervalDays = 0;
      ease = Math.max(MIN_EASE, ease - 0.2);
      break;
    case 'hard':
      repetitions += 1;
      intervalDays = intervalDays <= 1 ? 1 : Math.round(intervalDays * 1.2);
      ease = Math.max(MIN_EASE, ease - 0.15);
      break;
    case 'good':
      repetitions += 1;
      if (repetitions === 1) intervalDays = 1;
      else if (repetitions === 2) intervalDays = 3;
      else intervalDays = Math.round(intervalDays * ease);
      break;
    case 'easy':
      repetitions += 1;
      intervalDays =
        repetitions === 1 ? 4 : Math.round(Math.max(intervalDays, 3) * ease * 1.3);
      ease = ease + 0.15;
      break;
  }

  intervalDays = Math.min(MAX_INTERVAL_DAYS, Math.max(0, intervalDays));

  return {
    intervalDays,
    ease: Math.round(ease * 100) / 100,
    repetitions,
    lapses,
    dueDate: addDaysISO(today, intervalDays),
    lastReviewedDate: today,
  };
}

/**
 * XP de uma revisão: só pontua quando o cartão estava vencido ou era novo
 * (evita farm revisando o mesmo cartão sem parar) e nunca no "Errei".
 */
export function reviewXp(
  previous: SrsCardState | undefined,
  grade: ReviewGrade,
  today: string = todayLocalISO()
): number {
  if (grade === 'again') return 0;
  if (!isDue(previous, today)) return 0;
  return grade === 'easy' ? 3 : 2;
}

/** Valida/sanitiza um estado SRS vindo de localStorage ou backup importado. */
export function sanitizeSrsCards(raw: unknown): Record<string, SrsCardState> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, SrsCardState> = {};
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!value || typeof value !== 'object') continue;
    const v = value as Record<string, unknown>;
    const num = (x: unknown, fallback: number) =>
      typeof x === 'number' && Number.isFinite(x) ? x : fallback;
    if (!isValidISODate(v.dueDate)) continue;
    result[id] = {
      intervalDays: Math.min(
        MAX_INTERVAL_DAYS,
        Math.max(0, Math.round(num(v.intervalDays, 0)))
      ),
      ease: Math.max(MIN_EASE, num(v.ease, DEFAULT_EASE)),
      repetitions: Math.max(0, Math.round(num(v.repetitions, 0))),
      lapses: Math.max(0, Math.round(num(v.lapses, 0))),
      dueDate: v.dueDate,
      lastReviewedDate: isValidISODate(v.lastReviewedDate) ? v.lastReviewedDate : null,
    };
  }
  return result;
}

/** Teto padrão de cartões NOVOS apresentados por dia. */
export const DEFAULT_NEW_CARDS_PER_DAY = 20;

export interface ReviewQueueEntry {
  id: string;
  state: SrsCardState | undefined;
}

export interface ReviewQueueOptions {
  /** "Praticar tudo": ignora vencimento e o teto de novos (escolha explícita do aluno). */
  practiceAll?: boolean;
  /** Teto de cartões novos por dia (já ajustado à meta diária pela página). */
  newCardsLimit?: number;
  /** Cartões novos já apresentados hoje (progress.newCardsToday). */
  newCardsIntroducedToday?: number;
}

/**
 * Monta a fila de revisão do dia:
 * 1. cartões vencidos (mais antigos primeiro) — sempre entram;
 * 2. cartões novos, só até o teto diário restante
 *    (limite − já apresentados hoje), para não inundar o aluno de
 *    novidades que viram uma avalanche de vencimentos amanhã.
 */
export function buildReviewQueue(
  entries: readonly ReviewQueueEntry[],
  today: string = todayLocalISO(),
  options: ReviewQueueOptions = {}
): string[] {
  const {
    practiceAll = false,
    newCardsLimit = DEFAULT_NEW_CARDS_PER_DAY,
    newCardsIntroducedToday = 0,
  } = options;

  const byDueDate = [...entries].sort((a, b) =>
    (a.state?.dueDate ?? '0000-00-00').localeCompare(b.state?.dueDate ?? '0000-00-00')
  );

  if (practiceAll) return byDueDate.map((e) => e.id);

  const due = byDueDate.filter((e) => !isNewCard(e.state) && isDue(e.state, today));
  const fresh = byDueDate.filter((e) => isNewCard(e.state));
  const allowance = Math.max(0, newCardsLimit - newCardsIntroducedToday);

  return [...due.map((e) => e.id), ...fresh.slice(0, allowance).map((e) => e.id)];
}
