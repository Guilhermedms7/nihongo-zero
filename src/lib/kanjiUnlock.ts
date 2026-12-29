import { KANJI_LIST, KanjiCharacter } from '../data/kanjiData';
import { N4_MODULES_LIST, N5_MODULES_LIST } from '../data/modulesData';

/**
 * Desbloqueio de kanji por módulo: os kanji de cada nível são distribuídos
 * em ordem pela unidade correspondente (N5 pelos 33 módulos do N5, N4 pelos
 * módulos da Seção 2 · N4). Um kanji está desbloqueado quando o aluno concluiu
 * ao menos uma lição do módulo em que ele é apresentado — ou qualquer módulo
 * posterior da trilha. Nada é cobrado antes de apresentado, e o SRS de kanji
 * só recebe cartões já desbloqueados.
 */
const moduleOrder: string[] = [
  ...N5_MODULES_LIST.map((m) => m.id),
  ...N4_MODULES_LIST.map((m) => m.id),
];

function assign(level: 'n5' | 'n4', moduleIds: string[]): Map<string, string> {
  const list = KANJI_LIST.filter((k) => k.level === level);
  const map = new Map<string, string>();
  list.forEach((kanji, i) => {
    const idx = Math.min(
      moduleIds.length - 1,
      Math.floor((i / Math.max(1, list.length)) * moduleIds.length)
    );
    map.set(kanji.id, moduleIds[idx]);
  });
  return map;
}

const UNLOCK_MODULE: Map<string, string> = new Map([
  ...assign('n5', N5_MODULES_LIST.map((m) => m.id)),
  ...assign('n4', N4_MODULES_LIST.map((m) => m.id)),
]);

/** Módulo (id) em que o kanji é apresentado na trilha. */
export function kanjiUnlockModuleId(kanji: KanjiCharacter): string | undefined {
  return UNLOCK_MODULE.get(kanji.id);
}

/** Rótulo curto do módulo de apresentação, ex.: "Seção 2 · N4 · Módulo 7". */
export function kanjiUnlockLabel(kanji: KanjiCharacter): string {
  const id = kanjiUnlockModuleId(kanji);
  if (!id) return '';
  const mod = [...N5_MODULES_LIST, ...N4_MODULES_LIST].find((m) => m.id === id);
  if (!mod) return '';
  const secao = (mod.unit ?? 'n5') === 'n4' ? 'Seção 2 · N4' : 'Seção 1 · N5';
  return `${secao} · Módulo ${mod.number}`;
}

/**
 * Kanji desbloqueados dado o progresso: módulo alcançado = maior índice de
 * módulo com alguma lição concluída (a trilha é sequencial).
 */
export function unlockedKanji(completedLessonIds: string[]): KanjiCharacter[] {
  const completed = new Set(completedLessonIds);
  let reached = -1;
  [...N5_MODULES_LIST, ...N4_MODULES_LIST].forEach((mod, i) => {
    if (mod.lessons.some((l) => completed.has(l.id))) reached = Math.max(reached, i);
  });
  if (reached < 0) return [];
  return KANJI_LIST.filter((k) => {
    const id = kanjiUnlockModuleId(k);
    return id !== undefined && moduleOrder.indexOf(id) <= reached;
  });
}

export function isKanjiUnlocked(
  kanji: KanjiCharacter,
  completedLessonIds: string[]
): boolean {
  return unlockedKanji(completedLessonIds).some((k) => k.id === kanji.id);
}
