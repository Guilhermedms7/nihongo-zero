import { UserProgress } from '../types';
import { ALL_LESSONS, N4_LESSONS, N5_LESSONS } from '../data/modulesData';

export interface Achievement {
  id: string;
  emoji: string;
  title: string;
  description: string;
  unlocked: boolean;
  /** Progresso atual / meta, para exibição. */
  current: number;
  target: number;
}

/** Conquistas derivadas do progresso — sem estado próprio para salvar. */
export function computeAchievements(progress: UserProgress): Achievement[] {
  const lessons = progress.completedLessons.length;
  // Contagens por unidade/total só contam ids que existem na trilha atual
  // (progresso salvo antigo continua válido: ids N5 não mudaram).
  const completed = new Set(progress.completedLessons);
  const n5Done = N5_LESSONS.filter((l) => completed.has(l.id)).length;
  const allDone = ALL_LESSONS.filter((l) => completed.has(l.id)).length;
  const dialogues = progress.completedDialogues.length;
  const n4Done = N4_LESSONS.filter((l) => completed.has(l.id)).length;
  const vocab = progress.unlockedVocab.length;
  const kanjiReviewed = Object.keys(progress.srsCards).filter((id) =>
    id.startsWith('fc-kanji-')
  ).length;
  const finalExamDone = completed.has('n4-m25-l3') ? 1 : 0;
  const kana = progress.masteredKana.length;
  const reviews = progress.reviewedFlashcardsCount;

  const defs: Omit<Achievement, 'unlocked'>[] = [
    {
      id: 'primeira-licao',
      emoji: '🌱',
      title: 'Primeiro passo',
      description: 'Complete sua primeira lição',
      current: lessons,
      target: 1,
    },
    {
      id: 'seis-licoes',
      emoji: '🌿',
      title: 'Pegando o ritmo',
      description: 'Complete 6 lições',
      current: lessons,
      target: 6,
    },
    {
      id: 'doze-licoes',
      emoji: '🌸',
      title: 'Trilha florescendo',
      description: 'Complete 12 lições',
      current: lessons,
      target: 12,
    },
    {
      // Id legado mantido (não quebrar conquistas já exibidas); a meta deixou
      // de ser o 99 fixo e deriva da Seção 1 · N5.
      id: 'trinta-licoes',
      emoji: '🏯',
      title: 'Quase um sensei',
      description: `Complete todas as ${N5_LESSONS.length} lições da Seção 1 · N5`,
      current: n5Done,
      target: N5_LESSONS.length,
    },
    // Conquista da trilha inteira (N5+N4): só aparece quando o N4 entra,
    // para não duplicar a de cima enquanto a trilha é só N5.
    ...(N4_LESSONS.length > 0
      ? [
          {
            id: 'todas-licoes',
            emoji: '🗾',
            title: 'Trilha completa',
            description: `Complete todas as ${ALL_LESSONS.length} lições (N5 + N4)`,
            current: allDone,
            target: ALL_LESSONS.length,
          },
        ]
      : []),
    {
      id: 'dialogos',
      emoji: '💬',
      title: 'Conversador',
      description: 'Complete 4 mini-diálogos',
      current: dialogues,
      target: 4,
    },
    {
      id: 'kana-46',
      emoji: 'あ',
      title: 'Um alfabeto inteiro',
      description: 'Domine 46 kana',
      current: kana,
      target: 46,
    },
    {
      id: 'kana-92',
      emoji: 'ア',
      title: 'Hiragana + Katakana',
      description: 'Domine os 92 kana básicos',
      current: kana,
      target: 92,
    },
    {
      id: 'streak-3',
      emoji: '🔥',
      title: 'Três dias seguidos',
      description: 'Mantenha uma ofensiva de 3 dias',
      current: progress.streakDays,
      target: 3,
    },
    {
      id: 'streak-7',
      emoji: '☀️',
      title: 'Semana perfeita',
      description: 'Mantenha uma ofensiva de 7 dias',
      current: progress.streakDays,
      target: 7,
    },
    {
      id: 'revisoes-50',
      emoji: '🃏',
      title: 'Revisor dedicado',
      description: 'Faça 50 revisões de flashcards',
      current: reviews,
      target: 50,
    },
    {
      id: 'revisoes-200',
      emoji: '🧠',
      title: 'Memória de elefante',
      description: 'Faça 200 revisões de flashcards',
      current: reviews,
      target: 200,
    },
    {
      id: 'n4-metade',
      emoji: '🧭',
      title: 'Meio caminho do N4',
      description: `Complete metade das ${N4_LESSONS.length} lições da Seção 2 · N4`,
      current: n4Done,
      target: Math.ceil(N4_LESSONS.length / 2),
    },
    {
      id: 'vocab-1000',
      emoji: '📚',
      title: 'Mil palavras',
      description: 'Desbloqueie 1.000 cartões de vocabulário',
      current: vocab,
      target: 1000,
    },
    {
      id: 'kanji-srs-50',
      emoji: '漢',
      title: 'Kanji na memória',
      description: 'Revise 50 kanji diferentes nos flashcards (SRS)',
      current: kanjiReviewed,
      target: 50,
    },
    {
      id: 'simulado-final',
      emoji: '🎓',
      title: 'Formatura do básico',
      description: 'Conclua o simulado final da Seção 2 · N4',
      current: finalExamDone,
      target: 1,
    },
    {
      id: 'xp-1000',
      emoji: '⭐',
      title: 'Mil pontos',
      description: 'Acumule 1.000 XP',
      current: progress.xp,
      target: 1000,
    },
  ];

  return defs.map((d) => ({ ...d, unlocked: d.current >= d.target }));
}
