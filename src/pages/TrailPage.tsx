import React, { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  Play,
  MessageCircle,
  Clock,
  Zap,
  BookOpen,
  Languages,
  ArrowRight,
  ChevronDown,
  Search,
  ArrowLeft,
  CheckCircle2,
  Lock,
  Layers,
  Grid,
  Flame,
  Target,
} from 'lucide-react';
import {
  ALL_LESSONS,
  MODULES_LIST,
  N4_MODULES_LIST,
  N5_MODULES_LIST,
  moduleUnit,
  moduleUnitLabel,
} from '../data/modulesData';
import { ALL_KANA } from '../data/kanaData';
import { ADVANCED_KANA_LIST } from '../data/kanaAdvanced';
import { VOCABULARY_LIST } from '../data/vocabularyData';
import { unlockedKanji } from '../lib/kanjiUnlock';
import { buildReviewQueue, DEFAULT_NEW_CARDS_PER_DAY } from '../lib/srs';
import { todayLocalISO } from '../lib/dates';
import { AudioButtons } from '../components/AudioButtons';
import { useProgress } from '../context/ProgressContext';
import { Lesson, Module, ReviewGrade } from '../types';
import { computeAchievements } from '../lib/achievements';

/*
 * Redesign editorial (linguagem do english-zero, identidade sakura):
 * home em duas colunas, página da unidade em linha do tempo com filtros.
 * Lógica, rotas e progresso intactos; nenhum módulo é bloqueado de
 * verdade — "Bloqueado" aqui é só "ainda não alcançado na ordem".
 */

type UnitKey = 'n5' | 'n4';

interface UnitDef {
  key: UnitKey;
  label: string;
  sectionLabel: string;
  subtitle: string;
  modules: Module[];
}

const UNITS: UnitDef[] = [
  {
    key: 'n5' as const,
    label: 'Unidade N5',
    sectionLabel: 'Seção 1 · N5',
    subtitle:
      'Do zero absoluto ao básico completo: kana, frases do dia a dia e os primeiros kanji.',
    modules: N5_MODULES_LIST,
  },
  {
    key: 'n4' as const,
    label: 'Unidade N4',
    sectionLabel: 'Seção 2 · N4',
    subtitle:
      'O próximo nível: gramática intermediária inicial, mais vocabulário e kanji.',
    modules: N4_MODULES_LIST,
  },
].filter((unit) => unit.modules.length > 0);

const normalizeText = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

type NextStep =
  | { kind: 'lesson'; module: Module; lesson: Lesson }
  | { kind: 'dialogue'; module: Module };

/**
 * Próximo passo na ordem da trilha, escopado aos módulos recebidos:
 * lições do módulo e depois o diálogo dele. Um módulo só está completo
 * com lições + diálogo, então diálogo pendente é o próximo passo — nunca
 * um salto silencioso para a próxima seção.
 */
function nextStepIn(
  modules: Module[],
  completedLessons: string[],
  completedDialogues: string[]
): NextStep | undefined {
  for (const mod of modules) {
    const lesson = mod.lessons.find((l) => !completedLessons.includes(l.id));
    if (lesson) return { kind: 'lesson', module: mod, lesson };
    if (!completedDialogues.includes(mod.miniDialogue.id)) {
      return { kind: 'dialogue', module: mod };
    }
  }
  return undefined;
}

const stepHref = (step: NextStep) =>
  step.kind === 'lesson' ? `/licao/${step.lesson.id}` : `/dialogo/${step.module.id}`;

const stepTitle = (step: NextStep) =>
  step.kind === 'lesson' ? step.lesson.title : `Diálogo — ${step.module.miniDialogue.title}`;

function useTrailState() {
  const { progress, setRomajiMode } = useProgress();
  const { completedLessons, completedDialogues } = progress;
  const totalLessons = ALL_LESSONS.length;
  const completedCount = ALL_LESSONS.filter((l) =>
    completedLessons.includes(l.id)
  ).length;
  const totalSteps = totalLessons + MODULES_LIST.length;
  const completedSteps =
    completedCount +
    MODULES_LIST.filter((m) => completedDialogues.includes(m.miniDialogue.id)).length;
  const nextStep = nextStepIn(MODULES_LIST, completedLessons, completedDialogues);
  // Sem próximo passo = curso inteiro concluído (lições + diálogos). Nesse
  // estado a revisão recomeça do início, então módulo/lição de referência
  // são os primeiros — nunca o último módulo rotulando a primeira lição.
  const courseCompleted = totalSteps > 0 && !nextStep;
  const nextLesson = nextStep?.kind === 'lesson' ? nextStep.lesson : ALL_LESSONS[0];
  const currentModule = nextStep?.module ?? MODULES_LIST[0];
  const currentUnitKey = moduleUnit(currentModule) as UnitKey;
  const unitStats = (unit: UnitDef) => {
    const lessons = unit.modules.flatMap((m) => m.lessons);
    const done = lessons.filter((l) => completedLessons.includes(l.id)).length;
    const dialoguesDone = unit.modules.filter((m) =>
      completedDialogues.includes(m.miniDialogue.id)
    ).length;
    const modulesDone = unit.modules.filter(
      (m) =>
        m.lessons.every((l) => completedLessons.includes(l.id)) &&
        completedDialogues.includes(m.miniDialogue.id)
    ).length;
    const stepsTotal = lessons.length + unit.modules.length;
    const stepsDone = done + dialoguesDone;
    return {
      lessons,
      done,
      dialoguesDone,
      modulesDone,
      stepsTotal,
      stepsDone,
      // Percentual e selo contam lições + diálogos: módulo completo exige
      // os dois, então a unidade só fecha em 100% com tudo feito.
      percent: stepsTotal ? Math.round((stepsDone / stepsTotal) * 100) : 0,
      completed: stepsTotal > 0 && stepsDone === stepsTotal,
      nextStep: nextStepIn(unit.modules, completedLessons, completedDialogues),
    };
  };
  return {
    progress,
    setRomajiMode,
    totalLessons,
    completedCount,
    totalSteps,
    completedSteps,
    overallPercent: totalSteps ? Math.round((completedSteps / totalSteps) * 100) : 0,
    courseCompleted,
    nextStep,
    nextLesson,
    currentModule,
    currentUnitKey,
    unitStats,
  };
}

type TrailState = ReturnType<typeof useTrailState>;
type ModuleStatus = 'concluido' | 'andamento' | 'disponivel' | 'bloqueado';

function moduleStatus(
  mod: Module,
  unit: UnitDef,
  completedLessons: string[],
  completedDialogues: string[]
): ModuleStatus {
  const doneLessons = mod.lessons.filter((l) => completedLessons.includes(l.id)).length;
  const dialogueDone = completedDialogues.includes(mod.miniDialogue.id);
  if (doneLessons === mod.lessons.length && dialogueDone) return 'concluido';
  if (doneLessons > 0 || dialogueDone) return 'andamento';
  const firstIncomplete = unit.modules.find(
    (m) =>
      !(
        m.lessons.every((l) => completedLessons.includes(l.id)) &&
        completedDialogues.includes(m.miniDialogue.id)
      )
  );
  return firstIncomplete?.id === mod.id ? 'disponivel' : 'bloqueado';
}

const STATUS_BADGE: Record<ModuleStatus, { label: string; className: string }> = {
  disponivel: { label: 'Disponível', className: 'nz-seal' },
  andamento: {
    label: 'Em andamento',
    className:
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-400/30',
  },
  concluido: {
    label: 'Concluído',
    className:
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-400/30',
  },
  bloqueado: {
    label: 'Bloqueado',
    className:
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-500/10 text-slate-500 dark:text-slate-300 border border-slate-400/20',
  },
};

/* ---------------- Revisão rápida (flashcard real do SRS) ---------------- */

interface QuickCard {
  id: string;
  frontJp: string;
  audioText?: string;
  badge: string;
  romaji: string;
  meaningPt: string;
}

const QuickReview: React.FC = () => {
  const { progress, recordFlashcardReview } = useProgress();
  const today = todayLocalISO();
  const hasUnlocked =
    progress.masteredKana.length > 0 || progress.unlockedVocab.length > 0;

  const allCards = useMemo<QuickCard[]>(() => {
    if (!hasUnlocked) return [];
    const kanaCards = [...ALL_KANA, ...ADVANCED_KANA_LIST]
      .filter((k) => progress.masteredKana.includes(k.char))
      .map((k) => ({
        id: `fc-kana-${k.id}`,
        frontJp: k.char,
        badge: k.system === 'hiragana' ? 'Hiragana' : 'Katakana',
        romaji: k.romaji,
        meaningPt: `Som: ${k.soundPt}`,
      }));
    const vocabCards = VOCABULARY_LIST.filter((v) =>
      progress.unlockedVocab.includes(v.id)
    ).map((v) => ({
      id: `fc-vocab-${v.id}`,
      frontJp: v.jp,
      badge: 'Vocabulário',
      romaji: v.romaji,
      meaningPt: v.pt,
    }));
    const kanjiCards = unlockedKanji(progress.completedLessons).map((k) => ({
      id: `fc-kanji-${k.id}`,
      frontJp: k.char,
      audioText: k.exampleWord.kana,
      badge: `Kanji ${k.level.toUpperCase()}`,
      romaji: k.exampleWord.romaji,
      meaningPt: `${k.meaningPt} — ${k.exampleWord.jp}: ${k.exampleWord.pt}`,
    }));
    return [...kanaCards, ...vocabCards, ...kanjiCards];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasUnlocked, progress.masteredKana, progress.unlockedVocab, progress.completedLessons]);

  // Fila montada uma vez (mesma regra da página de Flashcards): vencidos
  // primeiro, novos até o teto diário. Responder aqui usa o mesmo
  // recordFlashcardReview, então o agendamento SM-2 é idêntico e seguro.
  const [queueIds] = useState<string[]>(() => {
    if (!hasUnlocked) return [];
    const newCardsIntroducedToday =
      progress.newCardsToday?.date === today ? progress.newCardsToday.count : 0;
    return buildReviewQueue(
      allCards.map((c) => ({ id: c.id, state: progress.srsCards[c.id] })),
      today,
      {
        newCardsLimit: Math.min(DEFAULT_NEW_CARDS_PER_DAY, progress.dailyReviewGoal),
        newCardsIntroducedToday,
      }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  });
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const current = allCards.find((c) => c.id === queueIds[index]);

  const grade = (g: ReviewGrade) => {
    if (!current) return;
    recordFlashcardReview(current.id, g);
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  return (
    <section className="nz-card p-5" aria-label="Revisão rápida">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-extrabold">Revisão rápida</h2>
        <Link to="/revisao" className="text-xs font-bold text-sakura-500 hover:text-sakura-400">
          Ver deck →
        </Link>
      </div>

      {!hasUnlocked ? (
        <div className="mt-4 space-y-3">
          <p className="text-sm nz-text-2 leading-relaxed">
            Conclua a primeira lição e os cartões de kana e vocabulário aparecem aqui,
            agendados para revisar antes de você esquecer.
          </p>
          <Link to={`/licao/${ALL_LESSONS[0].id}`} className="nz-btn-primary w-full">
            <Play size={15} className="fill-white" aria-hidden /> Começar a lição 1
          </Link>
        </div>
      ) : !current ? (
        <p className="mt-4 text-sm nz-text-2 leading-relaxed">
          Revisão de hoje em dia. Volte amanhã ou pratique o deck completo quando quiser.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? 'Ocultar resposta do cartão' : 'Virar cartão para ver a resposta'}
            className="nz-inner w-full p-4 text-left transition-colors hover:border-[var(--nz-accent-border)]"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider nz-text-2">
              {current.badge} · {flipped ? 'resposta' : 'clique para virar'}
            </span>
            <span className="font-jp block mt-1 text-3xl font-extrabold">{current.frontJp}</span>
            {flipped && (
              <span className="block mt-2 text-sm">
                <span className="font-bold text-sakura-500">{current.romaji}</span>
                <span className="block nz-text-2 mt-0.5">{current.meaningPt}</span>
              </span>
            )}
          </button>
          <div className="flex items-center justify-between gap-2">
            <AudioButtons text={current.audioText ?? current.frontJp} size="sm" />
            <span className="text-xs nz-text-2">
              {index + 1} de {queueIds.length}
            </span>
          </div>
          {flipped && (
            <div className="grid grid-cols-4 gap-1.5">
              <button type="button" onClick={() => grade('again')} className="rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold py-2">Errei</button>
              <button type="button" onClick={() => grade('hard')} className="rounded-lg bg-amber-500 hover:bg-amber-400 text-white text-xs font-bold py-2">Difícil</button>
              <button type="button" onClick={() => grade('good')} className="rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2">Bom</button>
              <button type="button" onClick={() => grade('easy')} className="rounded-lg bg-sakura-600 hover:bg-sakura-500 text-white text-xs font-bold py-2">Fácil</button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

/* ---------------- Home ---------------- */

const TrailHero: React.FC<{ state: TrailState }> = ({ state }) => {
  const {
    progress,
    totalLessons,
    totalSteps,
    completedSteps,
    overallPercent,
    courseCompleted,
    nextStep,
    nextLesson,
    currentModule,
  } = state;
  return (
    <section className="nz-hero p-5 sm:p-7 relative overflow-hidden">
      <div
        className="absolute -right-4 -bottom-10 font-jp text-[130px] font-extrabold text-sakura-500/10 select-none pointer-events-none leading-none"
        aria-hidden
      >
        日本
      </div>
      <div className="relative">
        <span className="nz-seal uppercase tracking-wider">
          Do zero ao N4 · teoria em português
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
          nihongo<span className="text-sakura-500">-zero</span>
        </h1>
        <p className="mt-2 text-sm sm:text-base nz-text-2 leading-relaxed max-w-2xl">
          {MODULES_LIST.length} módulos • {totalLessons} lições • kana, vocabulário e kanji
          com áudio — sem ser cobrado por nada que ainda não foi ensinado.
        </p>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-3 text-xs font-bold">
            <span className="nz-text-2 shrink-0">Progresso geral do curso</span>
            <span className="text-right">
              {completedSteps} / {totalSteps} passos concluídos (lições + diálogos)
            </span>
          </div>
          <div
            className="nz-progress mt-2"
            role="progressbar"
            aria-valuenow={overallPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progresso geral do curso"
          >
            <div style={{ width: `${Math.max(overallPercent, completedSteps > 0 ? 2 : 0)}%` }} />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-bold nz-text-2">
          <span className="inline-flex items-center gap-1.5">
            <Zap size={14} className="text-amber-400" /> {progress.xp} XP acumulados
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Flame size={14} className="text-amber-500" /> {progress.streakDays} dias seguidos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Target size={14} className="text-sakura-500" /> {progress.masteredKana.length} kana
            dominados · {progress.unlockedVocab.length} palavras
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            to={nextStep ? stepHref(nextStep) : `/licao/${nextLesson.id}`}
            className="nz-btn-primary"
          >
            <Play size={16} className="fill-white" aria-hidden />
            {completedSteps === 0
              ? 'Começar lição'
              : courseCompleted
                ? 'Revisar curso'
                : nextStep?.kind === 'dialogue'
                  ? 'Continuar diálogo'
                  : 'Continuar lição'}
          </Link>
          <div className="leading-tight">
            <div className="text-[11px] font-bold uppercase tracking-wider nz-text-2">
              {courseCompleted
                ? 'Curso concluído'
                : `${moduleUnitLabel(currentModule)} · Módulo ${currentModule.number}`}
            </div>
            <div className="text-sm font-bold">
              {courseCompleted
                ? `Revisão a partir da ${moduleUnitLabel(currentModule)} · Módulo ${currentModule.number} — ${nextLesson.title}`
                : nextStep
                  ? stepTitle(nextStep)
                  : nextLesson.title}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const RomajiSelector: React.FC<{ state: TrailState }> = ({ state }) => {
  const { progress, setRomajiMode } = state;
  const options = [
    { id: 'always' as const, label: 'Mostrar sempre' },
    { id: 'smart' as const, label: 'Esconder Kanas aprendidos' },
    { id: 'never' as const, label: 'Nunca mostrar' },
  ];
  return (
    <section className="nz-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--nz-accent-soft)] text-sakura-500 flex items-center justify-center shrink-0">
          <Languages size={20} strokeWidth={1.7} />
        </div>
        <div>
          <h2 className="text-sm font-extrabold">Apoio de Leitura (Romaji)</h2>
          <p className="text-xs nz-text-2 mt-0.5 leading-relaxed">
            Veja sempre a leitura em letras latinas ou oculte automaticamente nas palavras
            cujos kana você já aprendeu.
          </p>
        </div>
      </div>
      <div className="inline-flex rounded-xl p-1 nz-inner shrink-0 self-start sm:self-center">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setRomajiMode(opt.id)}
            aria-pressed={progress.romajiMode === opt.id}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              progress.romajiMode === opt.id
                ? 'bg-sakura-600 text-white'
                : 'nz-text-2 hover:text-[var(--nz-text)]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </section>
  );
};

const Achievements: React.FC<{ state: TrailState }> = ({ state }) => {
  const achievements = computeAchievements(state.progress);
  const unlocked = achievements.filter((a) => a.unlocked);
  const next = achievements
    .filter((a) => !a.unlocked)
    .sort((a, b) => b.current / b.target - a.current / a.target)[0];
  return (
    <section className="nz-card p-5 space-y-3" aria-label="Marcos da jornada">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-extrabold">Marcos da jornada</h2>
        <span className="text-xs font-bold nz-text-2">
          {unlocked.length}/{achievements.length} conquistas
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {unlocked.slice(-6).map((a) => (
          <span
            key={a.id}
            title={a.description}
            className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-400/30 text-xs font-bold"
          >
            {a.emoji} {a.title}
          </span>
        ))}
        {next && (
          <span
            title={next.description}
            className="px-2.5 py-1 rounded-full nz-inner text-xs font-bold nz-text-2"
          >
            Próximo: {next.emoji} {next.title} ({Math.min(next.current, next.target)}/{next.target})
          </span>
        )}
      </div>
    </section>
  );
};

const Shortcuts: React.FC = () => (
  <section className="nz-card p-5" aria-label="Atalhos de prática">
    <h2 className="text-sm font-extrabold">Atalhos de prática</h2>
    <div className="mt-3 space-y-1">
      {[
        { to: '/kana', icon: Grid, label: 'Quadro Kana', desc: 'Hiragana e katakana com som' },
        { to: '/kanji', icon: BookOpen, label: 'Kanji', desc: 'Leituras, significados e quiz' },
        { to: '/revisao', icon: Layers, label: 'Flashcards', desc: 'Repetição espaçada do que você aprendeu' },
      ].map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--nz-accent-soft)]"
          >
            <Icon size={18} strokeWidth={1.7} className="text-sakura-500 shrink-0" />
            <span className="min-w-0">
              <span className="block text-sm font-bold">{item.label}</span>
              <span className="block text-xs nz-text-2 truncate">{item.desc}</span>
            </span>
            <ArrowRight size={15} className="ml-auto nz-text-2 shrink-0" aria-hidden />
          </Link>
        );
      })}
    </div>
  </section>
);

export const TrailPage: React.FC = () => {
  const state = useTrailState();
  const { currentUnitKey, unitStats } = state;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
      <div className="space-y-6 min-w-0">
        <TrailHero state={state} />

        <section aria-label="Seções do curso" className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold">Seções do curso</h2>
              <p className="text-sm nz-text-2 mt-0.5">
                Escolha uma seção para explorar o mapa de módulos.
              </p>
            </div>
            <span className="text-xs font-bold nz-text-2">2 níveis JLPT</span>
          </div>

          {UNITS.map((unit) => {
            const stats = unitStats(unit);
            const isCurrent = unit.key === currentUnitKey && !stats.completed;
            const status = stats.completed
              ? 'Concluído!'
              : isCurrent
                ? 'Você está aqui'
                : stats.stepsDone > 0
                  ? 'Em andamento'
                  : 'Não iniciado';
            if (!isCurrent && !stats.completed && stats.stepsDone === 0) {
              // Seção ainda não alcançada: linha compacta com Prévia.
              return (
                <article key={unit.key} className="nz-card p-5 opacity-80">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="nz-label">{unit.sectionLabel}</span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold nz-text-2">
                          <Lock size={12} aria-hidden /> Bloqueada
                        </span>
                      </div>
                      <h3 className="mt-1 text-lg font-extrabold">
                        <Link
                          to={`/trilha/${unit.key}`}
                          aria-label={`Abrir ${unit.label}`}
                          className="hover:text-sakura-500 transition-colors"
                        >
                          {unit.label}
                        </Link>
                      </h3>
                      <p className="text-xs nz-text-2 mt-0.5">
                        {stats.modulesDone}/{unit.modules.length} módulos concluídos ·{' '}
                        {unit.subtitle}
                      </p>
                    </div>
                    <Link to={`/trilha/${unit.key}`} className="nz-btn-quiet shrink-0">
                      Prévia <ArrowRight size={15} aria-hidden />
                    </Link>
                  </div>
                </article>
              );
            }
            return (
              <article key={unit.key} className="nz-card p-5 sm:p-6 relative">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="nz-label">{unit.sectionLabel}</span>
                      <span
                        className={
                          stats.completed
                            ? 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-400/30'
                            : 'nz-seal'
                        }
                      >
                        {stats.completed && <CheckCircle2 size={12} aria-hidden />}
                        {status}
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl font-extrabold">
                      <Link
                        to={`/trilha/${unit.key}`}
                        aria-label={`Abrir ${unit.label}`}
                        className="hover:text-sakura-500 transition-colors"
                      >
                        {unit.label}
                      </Link>
                    </h3>
                    <p className="text-sm nz-text-2 mt-1 max-w-2xl leading-relaxed">
                      {unit.subtitle}
                    </p>
                  </div>
                  <span className="text-2xl font-extrabold">{stats.percent}%</span>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap justify-between gap-2 text-xs font-bold nz-text-2">
                    <span>
                      {stats.modulesDone}/{unit.modules.length} módulos concluídos
                    </span>
                    <span>
                      {stats.stepsDone} de {stats.stepsTotal} passos
                    </span>
                  </div>
                  <div
                    className="nz-progress mt-2"
                    role="progressbar"
                    aria-valuenow={stats.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Progresso da ${unit.label}`}
                  >
                    <div style={{ width: `${stats.percent}%` }} />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {isCurrent ? (
                    <>
                      {stats.nextStep && (
                        <Link to={stepHref(stats.nextStep)} className="nz-btn-primary">
                          <Play size={15} className="fill-white" aria-hidden />{' '}
                          {stats.nextStep.kind === 'dialogue'
                            ? 'Continuar diálogo'
                            : 'Continuar'}
                        </Link>
                      )}
                      <Link to={`/trilha/${unit.key}`} className="nz-btn-quiet">
                        Abrir seção <ArrowRight size={15} aria-hidden />
                      </Link>
                    </>
                  ) : (
                    <Link to={`/trilha/${unit.key}`} className="nz-btn-primary">
                      {stats.completed ? 'Revisar' : 'Abrir'}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        <RomajiSelector state={state} />
      </div>

      <aside className="space-y-5 lg:sticky lg:top-24">
        <QuickReview />
        <Shortcuts />
        <Achievements state={state} />
      </aside>
    </div>
  );
};

/* ---------------- Página da unidade ---------------- */

interface ModuleCardProps {
  mod: Module;
  unit: UnitDef;
  status: ModuleStatus;
  completedLessons: string[];
  completedDialogues: string[];
  nextLessonId: string;
  nextDialogueModuleId?: string;
  open: boolean;
  onToggle: () => void;
}

const ModuleCard: React.FC<ModuleCardProps> = ({
  mod,
  unit,
  status,
  completedLessons,
  completedDialogues,
  nextLessonId,
  nextDialogueModuleId,
  open,
  onToggle,
}) => {
  const doneLessons = mod.lessons.filter((l) => completedLessons.includes(l.id)).length;
  const dialogueDone = completedDialogues.includes(mod.miniDialogue.id);
  const stepsDone = doneLessons + (dialogueDone ? 1 : 0);
  const stepsTotal = mod.lessons.length + 1;
  const badge = STATUS_BADGE[status];
  const locked = status === 'bloqueado';

  return (
    <div className="relative">
      <div
        className={`absolute -left-8 top-6 hidden sm:flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-extrabold ${
          status === 'concluido'
            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-500'
            : locked
              ? 'border-[var(--nz-border)] bg-[var(--nz-inner)] nz-text-2'
              : 'border-sakura-400 bg-[var(--nz-accent-soft)] text-sakura-500 shadow-[0_0_12px_rgba(229,23,70,0.4)]'
        }`}
        aria-hidden
      >
        {status === 'concluido' ? '✓' : mod.number}
      </div>

      <div
        className={`nz-card overflow-hidden ${locked ? 'opacity-80' : ''} ${
          open ? '!border-[var(--nz-accent-border)]' : ''
        }`}
      >
        <button
          type="button"
          aria-expanded={open}
          onClick={onToggle}
          className="w-full text-left p-5"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-sakura-500">
                  Módulo {mod.number}
                </span>
                <span className={badge.className}>{badge.label}</span>
                <span className="text-xs nz-text-2">
                  {stepsDone}/{stepsTotal} passos
                </span>
              </div>
              <h2 className="mt-1.5 text-lg font-extrabold">{mod.title}</h2>
              <p className="text-xs sm:text-sm nz-text-2 mt-1 leading-relaxed">
                {mod.description}
              </p>
            </div>
            <span className="flex items-center gap-2 shrink-0 pt-1">
              {locked && <Lock size={15} className="nz-text-2" aria-hidden />}
              <ChevronDown
                size={19}
                aria-hidden
                className={`nz-text-2 transition-transform ${open ? 'rotate-180 text-sakura-500' : ''}`}
              />
            </span>
          </div>
        </button>

        {open && (
          <div className="border-t border-[var(--nz-border)] bg-[var(--nz-inner)] p-4 space-y-2">
            {mod.lessons.map((lesson, idx) => {
              const isDone = completedLessons.includes(lesson.id);
              const isNext = nextLessonId === lesson.id && !isDone;
              const unitLessonNumber =
                unit.modules
                  .slice(0, unit.modules.findIndex((m) => m.id === mod.id))
                  .reduce((acc, m) => acc + m.lessons.length, 0) +
                idx +
                1;
              return (
                <div
                  key={lesson.id}
                  className="nz-card !shadow-none p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-0.5 shrink-0" aria-hidden>
                      {isDone ? (
                        <CheckCircle2 size={19} className="text-emerald-500" />
                      ) : isNext ? (
                        <Play size={17} className="text-sakura-500 fill-sakura-500" />
                      ) : (
                        <Play size={17} className="nz-text-2" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold">
                          Lição {unitLessonNumber} — {lesson.title}
                        </span>
                        <span className="nz-seal">Lição</span>
                        {isNext && <span className="nz-seal">Próximo passo</span>}
                      </div>
                      <p className="text-xs nz-text-2 mt-0.5">{lesson.subtitle}</p>
                      <p className="text-xs nz-text-2 mt-1 inline-flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} aria-hidden /> {lesson.estimatedMinutes} min
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-amber-500">
                          <Zap size={12} aria-hidden /> +{lesson.xpReward} XP
                        </span>
                      </p>
                    </div>
                  </div>
                  <Link
                    to={`/licao/${lesson.id}`}
                    className={`shrink-0 ${isDone ? 'nz-btn-quiet !py-2 !px-4 text-xs' : 'nz-btn-primary !py-2 !px-4 text-xs'}`}
                  >
                    {isDone ? 'Rever' : 'Abrir lição'}
                  </Link>
                </div>
              );
            })}

            <div className="nz-card !shadow-none p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <span className="mt-0.5 shrink-0" aria-hidden>
                  {dialogueDone ? (
                    <CheckCircle2 size={19} className="text-emerald-500" />
                  ) : (
                    <MessageCircle size={18} className="text-amber-500" />
                  )}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold">Diálogo — {mod.miniDialogue.title}</span>
                    {nextDialogueModuleId === mod.id && !dialogueDone && (
                      <span className="nz-seal">Próximo passo</span>
                    )}
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-400/30">
                      Diálogo
                    </span>
                  </div>
                  <p className="text-xs nz-text-2 mt-0.5">{mod.miniDialogue.settingDescription}</p>
                  <p className="text-xs nz-text-2 mt-1 inline-flex items-center gap-1 font-bold text-amber-500">
                    <Zap size={12} aria-hidden /> +80 XP
                  </p>
                </div>
              </div>
              <Link
                to={`/dialogo/${mod.id}`}
                className={`shrink-0 ${dialogueDone ? 'nz-btn-quiet !py-2 !px-4 text-xs' : 'nz-btn-primary !py-2 !px-4 text-xs'}`}
              >
                {dialogueDone ? 'Rever' : 'Abrir lição'}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

type ModuleFilter = 'todos' | 'andamento' | 'concluidos' | 'bloqueados';

export const UnitTrailPage: React.FC = () => {
  const { unit: unitParam } = useParams();
  const state = useTrailState();
  const { progress, unitStats } = state;
  const unit = UNITS.find((u) => u.key === unitParam);

  const firstOpenModule = useMemo(() => {
    if (!unit) return undefined;
    return (
      unit.modules.find(
        (m) =>
          m.lessons.some((l) => !progress.completedLessons.includes(l.id)) ||
          !progress.completedDialogues.includes(m.miniDialogue.id)
      ) ?? unit.modules[0]
    );
    // Só o módulo inicial importa; progresso muda durante a visita sem
    // fechar o que o aluno abriu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit?.key]);
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ModuleFilter>('todos');

  if (!unit) return <Navigate to="/" replace />;

  const stats = unitStats(unit);
  const otherUnit = UNITS.find((u) => u.key !== unit.key);
  const searchTerm = normalizeText(query.trim());
  const searching = searchTerm.length > 0;

  const statusOf = (mod: Module) =>
    moduleStatus(mod, unit, progress.completedLessons, progress.completedDialogues);

  const visibleModules = unit.modules.filter((mod) => {
    const status = statusOf(mod);
    const matchesFilter =
      filter === 'todos' ||
      (filter === 'andamento' && (status === 'andamento' || status === 'disponivel')) ||
      (filter === 'concluidos' && status === 'concluido') ||
      (filter === 'bloqueados' && status === 'bloqueado');
    const matchesQuery =
      !searchTerm ||
      normalizeText(
        `${mod.number} ${mod.title} ${mod.description} ${mod.lessons
          .map((l) => `${l.title} ${l.subtitle}`)
          .join(' ')}`
      ).includes(searchTerm);
    return matchesFilter && matchesQuery;
  });

  const isModuleOpen = (mod: Module) =>
    searching || (openModules[mod.id] ?? mod.id === firstOpenModule?.id);

  const filterTabs: { id: ModuleFilter; label: string }[] = [
    { id: 'todos', label: 'Todos os módulos' },
    { id: 'andamento', label: 'Em andamento' },
    { id: 'concluidos', label: 'Concluídos' },
    { id: 'bloqueados', label: 'Bloqueados' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
      <div className="space-y-5 min-w-0">
        <section className="nz-hero p-5 sm:p-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold nz-text-2 hover:text-sakura-500 transition-colors"
          >
            <ArrowLeft size={14} aria-hidden /> Voltar para as seções
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="nz-label">{unit.sectionLabel}</span>
            <span
              className={
                stats.completed
                  ? 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-400/30'
                  : 'nz-seal'
              }
            >
              {stats.completed ? 'Concluída' : stats.stepsDone > 0 ? 'Em andamento' : 'Não iniciada'}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">{unit.label}</h1>
              <p className="text-sm nz-text-2 mt-1 max-w-2xl leading-relaxed">{unit.subtitle}</p>
            </div>
            <span className="text-2xl font-extrabold">{stats.percent}%</span>
          </div>
          <div className="mt-4">
            <div className="flex flex-wrap justify-between gap-2 text-xs font-bold nz-text-2">
              <span>
                {stats.modulesDone}/{unit.modules.length} módulos concluídos
              </span>
              <span>
                {stats.stepsDone} de {stats.stepsTotal} passos
              </span>
            </div>
            <div
              className="nz-progress mt-2"
              role="progressbar"
              aria-valuenow={stats.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Progresso da ${unit.label}`}
            >
              <div style={{ width: `${stats.percent}%` }} />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {stats.nextStep ? (
              <Link to={stepHref(stats.nextStep)} className="nz-btn-primary">
                <Play size={15} className="fill-white" aria-hidden />{' '}
                {stats.nextStep.kind === 'dialogue' ? 'Continuar diálogo' : 'Continuar'}
              </Link>
            ) : (
              <>
                <Link
                  to={`/licao/${unit.modules[0].lessons[0].id}`}
                  className="nz-btn-primary"
                >
                  <Play size={15} className="fill-white" aria-hidden /> Revisar seção
                </Link>
                <span className="text-xs font-bold nz-text-2">
                  Seção concluída — a revisão começa na primeira lição da {unit.label}.
                </span>
              </>
            )}
          </div>
        </section>

        <nav
          aria-label={`Navegação da ${unit.label}`}
          className="flex flex-wrap items-center gap-2"
        >
          <span aria-current="page" className="nz-btn-primary !py-2 !px-4 !text-xs !shadow-none">
            {unit.key.toUpperCase()} · {stats.percent}%
          </span>
          {otherUnit && (
            <Link
              to={`/trilha/${otherUnit.key}`}
              className="nz-btn-quiet !py-2 !px-4 !text-xs"
            >
              {otherUnit.key.toUpperCase()} · {unitStats(otherUnit).percent}%
            </Link>
          )}
          <label className="relative flex-1 min-w-[160px]">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 nz-text-2"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar módulo ou tema…"
              aria-label="Buscar módulo ou tema"
              className="w-full rounded-full border border-[var(--nz-border)] bg-[var(--nz-card)] py-2 pl-9 pr-3 text-sm text-[var(--nz-text)] placeholder:text-[var(--nz-text-2)] focus:outline-none focus:border-[var(--nz-accent-border)]"
            />
          </label>
        </nav>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar módulos">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={filter === tab.id}
              className={
                filter === tab.id
                  ? 'nz-btn-primary !py-1.5 !px-4 !text-xs !shadow-none'
                  : 'nz-btn-quiet !py-1.5 !px-4 !text-xs'
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        <section
          aria-label={`Módulos da ${unit.label}`}
          className="relative space-y-4 sm:pl-8"
        >
          <div
            className="pointer-events-none absolute bottom-6 left-3 top-6 hidden sm:block w-px bg-[var(--nz-border)]"
            aria-hidden
          />
          {visibleModules.length === 0 ? (
            <p className="nz-card p-8 text-center text-sm nz-text-2">
              {searching
                ? `Nenhum módulo encontrado para “${query}” na ${unit.label}.`
                : 'Nenhum módulo neste filtro ainda.'}
            </p>
          ) : (
            visibleModules.map((mod) => (
              <ModuleCard
                key={mod.id}
                mod={mod}
                unit={unit}
                status={statusOf(mod)}
                completedLessons={progress.completedLessons}
                completedDialogues={progress.completedDialogues}
                nextLessonId={
                  stats.nextStep?.kind === 'lesson' ? stats.nextStep.lesson.id : ''
                }
                nextDialogueModuleId={
                  stats.nextStep?.kind === 'dialogue' ? stats.nextStep.module.id : undefined
                }
                open={isModuleOpen(mod)}
                onToggle={() =>
                  setOpenModules((prev) => ({ ...prev, [mod.id]: !isModuleOpen(mod) }))
                }
              />
            ))
          )}
        </section>
      </div>

      <aside className="space-y-5 lg:sticky lg:top-24">
        {otherUnit && (
          <section className="nz-card p-5" aria-label="Próximo marco">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-sakura-500">
                Próximo marco
              </span>
              <Lock size={15} className="nz-text-2" aria-hidden />
            </div>
            <h2 className="mt-2 text-base font-extrabold">{otherUnit.sectionLabel}</h2>
            <p className="text-xs nz-text-2 leading-relaxed mt-1">{otherUnit.subtitle}</p>
            <div className="nz-progress mt-4" aria-hidden>
              <div style={{ width: `${Math.max(stats.percent, stats.stepsDone > 0 ? 2 : 0)}%` }} />
            </div>
            <p className="text-[11px] nz-text-2 mt-2">
              {stats.percent}% do requisito {unit.key.toUpperCase()} concluído
            </p>
            <Link to={`/trilha/${otherUnit.key}`} className="nz-btn-quiet w-full mt-4 !text-xs">
              Prévia da {otherUnit.label} <ArrowRight size={14} aria-hidden />
            </Link>
          </section>
        )}

        <section className="nz-card p-5" aria-label="Tipos de lição">
          <h2 className="text-xs font-extrabold uppercase tracking-wider nz-text-2">
            Tipos de lição
          </h2>
          <div className="mt-3 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="nz-seal">Lição</span>
              <span className="nz-text-2">Teoria em PT + exercícios</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-400/30">
                Diálogo
              </span>
              <span className="nz-text-2">Situação real falada</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-400/30">
                Revisão
              </span>
              <span className="nz-text-2">Flashcards no momento certo</span>
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
};
