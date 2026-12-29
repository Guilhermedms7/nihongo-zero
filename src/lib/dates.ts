/** Utilidades de data local (YYYY-MM-DD) usadas por streak e SRS. */

export function toLocalISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function todayLocalISO(now: Date = new Date()): string {
  return toLocalISODate(now);
}

export function addDaysISO(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  return toLocalISODate(date);
}

export function isValidISODate(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

/**
 * Calcula a próxima ofensiva (streak) ao estudar hoje.
 * - Já estudou hoje: mantém (mínimo 1).
 * - Estudou ontem: +1.
 * - Qualquer outro caso: recomeça em 1.
 */
export function computeNextStreak(
  currentStreak: number,
  lastStudyDate: string | null,
  today: string = todayLocalISO()
): { streakDays: number; lastStudyDate: string } {
  if (lastStudyDate === today) {
    return { streakDays: Math.max(1, currentStreak), lastStudyDate: today };
  }
  if (lastStudyDate === addDaysISO(today, -1)) {
    return { streakDays: currentStreak + 1, lastStudyDate: today };
  }
  return { streakDays: 1, lastStudyDate: today };
}
