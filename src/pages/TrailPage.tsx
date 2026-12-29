import React, { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  Sparkles,
  Puzzle,
  Coffee,
  Compass,
  MapPin,
  CheckCircle2,
  Play,
  MessageCircle,
  Clock,
  Home,
  Hand,
  Heart,
  Sun,
  HeartPulse,
  ShoppingBag,
  Coins,
  Briefcase,
  ListChecks,
  Camera,
  Ban,
  Gift,
  Plane,
  GraduationCap,
  Scale,
  Hourglass,
  UtensilsCrossed,
  Trees,
  TrainFront,
  ShoppingCart,
  Dumbbell,
  Palette,
  Globe,
  Users,
  CalendarDays,
  Zap,
  BookOpen,
  Languages,
  ArrowRight,
  ChevronDown,
  Search,
  ArrowLeft,
  CheckCircle2 as CheckCircleIcon,
} from 'lucide-react';
import {
  ALL_LESSONS,
  MODULES_LIST,
  N4_MODULES_LIST,
  N5_MODULES_LIST,
  moduleUnit,
  moduleUnitLabel,
} from '../data/modulesData';
import { useProgress } from '../context/ProgressContext';
import { Module } from '../types';
import { computeAchievements } from '../lib/achievements';

const MODULE_ICONS = {
  Sparkles,
  Puzzle,
  Coffee,
  Compass,
  MapPin,
  Clock,
  Home,
  Hand,
  Heart,
  Sun,
  HeartPulse,
  ShoppingBag,
  Coins,
  Briefcase,
  ListChecks,
  Camera,
  Ban,
  Gift,
  Plane,
  GraduationCap,
  Scale,
  Hourglass,
  BookOpen,
  UtensilsCrossed,
  Trees,
  TrainFront,
  ShoppingCart,
  Dumbbell,
  Palette,
  Globe,
  Users,
  CalendarDays,
};

const ACCENT_STYLES: Record<
  Module['accentColor'],
  {
    badge: string;
    border: string;
    headerBg: string;
    iconBg: string;
    btn: string;
  }
> = {
  sakura: {
    badge: 'bg-sakura-100 text-sakura-800 dark:bg-rose-950 dark:text-rose-200 border border-sakura-200 dark:border-rose-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-sakura-50/90 to-rose-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-sakura-600 text-white',
    btn: 'bg-sakura-600 hover:bg-sakura-700 text-white',
  },
  indigo: {
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-indigo-50/90 to-purple-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-indigo-600 text-white',
    btn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200 border border-amber-200 dark:border-amber-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-amber-50/90 to-orange-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-amber-500 text-white',
    btn: 'bg-amber-500 hover:bg-amber-600 text-white',
  },
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-emerald-50/90 to-teal-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-emerald-600 text-white',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  sky: {
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200 border border-sky-200 dark:border-sky-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-sky-50/90 to-cyan-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-sky-600 text-white',
    btn: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  violet: {
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200 border border-violet-200 dark:border-violet-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-violet-50/90 to-purple-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-violet-600 text-white',
    btn: 'bg-violet-600 hover:bg-violet-700 text-white',
  },
  teal: {
    badge: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200 border border-teal-200 dark:border-teal-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-teal-50/90 to-emerald-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-teal-600 text-white',
    btn: 'bg-teal-600 hover:bg-teal-700 text-white',
  },
  rose: {
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200 border border-rose-200 dark:border-rose-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-rose-50/90 to-pink-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-rose-600 text-white',
    btn: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  fuchsia: {
    badge: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-200 border border-fuchsia-200 dark:border-fuchsia-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-fuchsia-50/90 to-pink-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-fuchsia-600 text-white',
    btn: 'bg-fuchsia-600 hover:bg-fuchsia-700 text-white',
  },
  orange: {
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200 border border-orange-200 dark:border-orange-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-orange-50/90 to-amber-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-orange-500 text-white',
    btn: 'bg-orange-500 hover:bg-orange-600 text-white',
  },
  red: {
    badge: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200 border border-red-200 dark:border-red-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-red-50/90 to-rose-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-red-600 text-white',
    btn: 'bg-red-600 hover:bg-red-700 text-white',
  },
  lime: {
    badge: 'bg-lime-100 text-lime-800 dark:bg-lime-950 dark:text-lime-200 border border-lime-200 dark:border-lime-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-lime-50/90 to-green-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-lime-600 text-white',
    btn: 'bg-lime-600 hover:bg-lime-700 text-white',
  },
  cyan: {
    badge: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-cyan-50/90 to-sky-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-cyan-600 text-white',
    btn: 'bg-cyan-600 hover:bg-cyan-700 text-white',
  },
  blue: {
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200 border border-blue-200 dark:border-blue-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-blue-50/90 to-indigo-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-blue-600 text-white',
    btn: 'bg-blue-600 hover:bg-blue-700 text-white',
  },
  purple: {
    badge: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200 border border-purple-200 dark:border-purple-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-purple-50/90 to-fuchsia-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-purple-600 text-white',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
  },
  pink: {
    badge: 'bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-200 border border-pink-200 dark:border-pink-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-pink-50/90 to-rose-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-pink-600 text-white',
    btn: 'bg-pink-600 hover:bg-pink-700 text-white',
  },
  yellow: {
    badge: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200 border border-yellow-200 dark:border-yellow-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-yellow-50/90 to-amber-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-yellow-500 text-white',
    btn: 'bg-yellow-500 hover:bg-yellow-600 text-white',
  },
  stone: {
    badge: 'bg-stone-100 text-stone-800 dark:bg-stone-900 dark:text-stone-200 border border-stone-200 dark:border-stone-700',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-stone-50/90 to-amber-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-stone-600 text-white',
    btn: 'bg-stone-600 hover:bg-stone-700 text-white',
  },
  green: {
    badge: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200 border border-green-200 dark:border-green-800',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-green-50/90 to-emerald-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-green-600 text-white',
    btn: 'bg-green-600 hover:bg-green-700 text-white',
  },
  slate: {
    badge: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700',
    border: 'border-slate-200 dark:border-slate-800',
    headerBg: 'bg-gradient-to-r from-slate-50/90 to-indigo-50/30 dark:from-slate-900 dark:to-slate-900',
    iconBg: 'bg-slate-700 text-white',
    btn: 'bg-slate-700 hover:bg-slate-800 text-white',
  },
};


type UnitKey = 'n5' | 'n4';

interface UnitDef {
  key: UnitKey;
  label: string;
  sectionLabel: string;
  subtitle: string;
  modules: Module[];
}

// Unidades do curso, cada uma com página própria (/trilha/n5, /trilha/n4).
// Unidade vazia (conteúdo ainda não integrado) não aparece.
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

function useTrailState() {
  const { progress, setRomajiMode } = useProgress();
  const totalLessons = ALL_LESSONS.length;
  const completedCount = ALL_LESSONS.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;
  const nextLesson =
    ALL_LESSONS.find((l) => !progress.completedLessons.includes(l.id)) ??
    ALL_LESSONS[0];
  const currentModule =
    MODULES_LIST.find((m) => m.lessons.some((l) => l.id === nextLesson.id)) ??
    MODULES_LIST[0];
  const currentUnitKey = moduleUnit(currentModule) as UnitKey;
  const unitStats = (unit: UnitDef) => {
    const lessons = unit.modules.flatMap((m) => m.lessons);
    const done = lessons.filter((l) =>
      progress.completedLessons.includes(l.id)
    ).length;
    const modulesDone = unit.modules.filter(
      (m) =>
        m.lessons.every((l) => progress.completedLessons.includes(l.id)) &&
        progress.completedDialogues.includes(m.miniDialogue.id)
    ).length;
    return {
      lessons,
      done,
      modulesDone,
      percent: lessons.length ? Math.round((done / lessons.length) * 100) : 0,
      completed: lessons.length > 0 && done === lessons.length,
    };
  };
  return {
    progress,
    setRomajiMode,
    totalLessons,
    completedCount,
    overallPercent: Math.round((completedCount / totalLessons) * 100),
    nextLesson,
    currentModule,
    currentUnitKey,
    unitStats,
  };
}

type TrailState = ReturnType<typeof useTrailState>;

const TrailHero: React.FC<{ state: TrailState }> = ({ state }) => {
  const { progress, totalLessons, completedCount, overallPercent, nextLesson } = state;
  return (
    <>
      {/* Hero de Boas-vindas & Progresso Geral */}
      <section className="rounded-3xl bg-gradient-to-br from-sakura-600 via-rose-600 to-indigo-700 text-white p-6 sm:p-8 shadow-lg relative overflow-hidden">
        <div className="absolute -right-6 -bottom-8 font-jp text-[150px] font-extrabold text-white/10 select-none pointer-events-none leading-none">
          日本
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-bold uppercase tracking-wider">
            🌸 Curso 100% Gratuito • Para Iniciantes Absolutos
          </span>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Aprenda Japonês do Absoluto Zero, passo a passo.
          </h1>

          <p className="text-sm sm:text-base text-rose-100 leading-relaxed">
            Sem termos gramaticais assustadores. Aprenda os sons, memórias visuais dos caracteres e monte suas primeiras frases como peças de Lego!
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              to={`/licao/${nextLesson.id}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-sakura-700 font-extrabold text-sm shadow-md hover:bg-rose-50 transition-all active:scale-95"
            >
              <Play size={17} className="fill-sakura-700" />
              <span>
                {completedCount === 0
                  ? 'Começar Lição 1 Agora'
                  : completedCount === totalLessons
                    ? 'Revisar Trilha'
                    : `Continuar: ${nextLesson.title}`}
              </span>
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/kana"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-colors"
            >
              <BookOpen size={17} />
              <span>Explorar Quadro Kana</span>
            </Link>
          </div>
        </div>

        {/* Barra de Progresso e Resumo */}
        <div className="relative z-10 mt-7 pt-5 border-t border-white/20 grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
          <div className="sm:col-span-2 space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span>Progresso geral da trilha</span>
              <span>
                {completedCount}/{totalLessons} lições ({overallPercent}%)
              </span>
            </div>
            <div className="h-3 rounded-full bg-black/25 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl px-4 py-2.5 backdrop-blur-sm">
            <div className="text-xs text-rose-100">Kanas Dominados</div>
            <div className="text-lg font-extrabold">{progress.masteredKana.length} letras</div>
          </div>

          <div className="bg-white/10 rounded-2xl px-4 py-2.5 backdrop-blur-sm">
            <div className="text-xs text-rose-100">Vocabulário</div>
            <div className="text-lg font-extrabold">{progress.unlockedVocab.length} palavras</div>
          </div>
        </div>
      </section>

    </>
  );
};

const RomajiSelector: React.FC<{ state: TrailState }> = ({ state }) => {
  const { progress, setRomajiMode } = state;
  return (
    <>
      {/* Seletor Rápido do Apoio de Romaji */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-sakura-50 dark:bg-slate-800 text-sakura-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <Languages size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Apoio de Leitura (Romaji)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Escolha ver sempre a leitura em letras latinas ou ocultar automaticamente nas palavras cujos Kanas você já aprendeu.
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 self-start sm:self-center">
          <button
            type="button"
            onClick={() => setRomajiMode('always')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              progress.romajiMode === 'always'
                ? 'bg-white dark:bg-slate-900 text-sakura-600 dark:text-sakura-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Mostrar sempre
          </button>
          <button
            type="button"
            onClick={() => setRomajiMode('smart')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              progress.romajiMode === 'smart'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Esconder Kanas aprendidos
          </button>
          <button
            type="button"
            onClick={() => setRomajiMode('never')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              progress.romajiMode === 'never'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Nunca mostrar
          </button>
        </div>
      </section>

    </>
  );
};

const Achievements: React.FC<{ state: TrailState }> = ({ state }) => {
  const { progress } = state;
  return (
    <>
      {/* Marcos e conquistas visíveis na trilha (próximo marco + recentes) */}
      {(() => {
        const achievements = computeAchievements(progress);
        const unlocked = achievements.filter((a) => a.unlocked);
        const next = achievements
          .filter((a) => !a.unlocked)
          .sort((a, b) => b.current / b.target - a.current / a.target)[0];
        return (
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                🏅 Marcos da jornada
              </h2>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {unlocked.length}/{achievements.length} conquistas
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {unlocked.slice(-6).map((a) => (
                <span
                  key={a.id}
                  title={a.description}
                  className="px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200 text-xs font-bold"
                >
                  {a.emoji} {a.title}
                </span>
              ))}
              {next && (
                <span
                  title={next.description}
                  className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold"
                >
                  Próximo: {next.emoji} {next.title} ({Math.min(next.current, next.target)}/{next.target})
                </span>
              )}
            </div>
          </section>
        );
      })()}

    </>
  );
};

interface ModuleCardProps {
  mod: Module;
  unitModules: Module[];
  completedLessons: string[];
  completedDialogues: string[];
  nextLessonId: string;
  currentModuleId: string;
  open: boolean;
  onToggle: () => void;
}

const ModuleCard: React.FC<ModuleCardProps> = ({
  mod,
  unitModules: fullUnitModules,
  completedLessons,
  completedDialogues,
  nextLessonId,
  currentModuleId,
  open,
  onToggle,
}) => {
  const progress = { completedLessons, completedDialogues };
  const nextLesson = { id: nextLessonId };
  const currentModule = { id: currentModuleId };
  const fullUnit = { modules: fullUnitModules };
  const Icon = MODULE_ICONS[mod.iconName];
  const styles = ACCENT_STYLES[mod.accentColor];
  const modCompletedCount = mod.lessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;
  const dialogueDone = progress.completedDialogues.includes(mod.miniDialogue.id);
  const modOpen = open;
  const modDone = modCompletedCount === mod.lessons.length && dialogueDone;

  return (
    <div
      key={mod.id}
      className={`rounded-3xl bg-white dark:bg-slate-900 border ${styles.border} shadow-sm overflow-hidden`}
    >
      {/* Cabeçalho do Módulo (recolhível) */}
      <button
        type="button"
        aria-expanded={modOpen}
onClick={onToggle}
        className={`w-full text-left ${styles.headerBg} p-5 sm:p-6 ${modOpen ? 'border-b border-slate-100 dark:border-slate-800' : ''}`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className={`w-12 h-12 rounded-2xl ${styles.iconBg} flex items-center justify-center shrink-0 shadow-sm`}
            >
              <Icon size={24} />
            </div>
            <div>
              <span className={`inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-full ${styles.badge} mb-1.5`}>
                {moduleUnitLabel(mod)} • Módulo {mod.number} • {modCompletedCount}/{mod.lessons.length} lições
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {mod.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                {mod.description}
              </p>
            </div>
          </div>
          <span className="flex items-center gap-2 shrink-0">
            {modDone && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                Concluído ✓
              </span>
            )}
            {mod.id === currentModule.id && !modDone && (
              <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-sakura-600 text-white">
                Você está aqui
              </span>
            )}
            <ChevronDown
              size={20}
              aria-hidden
              className={`text-slate-400 transition-transform ${modOpen ? 'rotate-180' : ''}`}
            />
          </span>
        </div>
      </button>

      {/* Lista Passo a Passo de Lições + Mini-Diálogo Final */}
      {modOpen && (
      <div className="p-5 sm:p-6">
        <div className="relative pl-6 sm:pl-8 space-y-4 before:content-[''] before:absolute before:left-2.5 sm:before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
          {mod.lessons.map((lesson, idx) => {
            const isDone = progress.completedLessons.includes(lesson.id);
            const isNext = nextLesson.id === lesson.id && !isDone;
            // Número da lição dentro da unidade (N5: 1–108; N4 recomeça do 1).
            const unitLessonNumber =
              fullUnit.modules
                .slice(0, fullUnit.modules.findIndex((m) => m.id === mod.id))
                .reduce((acc, m) => acc + m.lessons.length, 0) +
              idx +
              1;

            return (
              <div key={lesson.id} className="relative">
                {/* Bolinha na linha da trilha */}
                <div
                  className={`absolute -left-6 sm:-left-8 top-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border-2 ${
                    isDone
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : isNext
                        ? 'bg-sakura-600 border-sakura-600 text-white ring-4 ring-sakura-500/20'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-400'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <span className="text-[10px] font-extrabold">{unitLessonNumber}</span>
                  )}
                </div>

                {/* Card da Lição */}
                <Link
                  to={`/licao/${lesson.id}`}
                  className={`block rounded-2xl border p-4 sm:p-5 transition-all hover:shadow-md ${
                    isNext
                      ? 'border-sakura-400 dark:border-sakura-500 bg-sakura-50/30 dark:bg-slate-800/80 ring-1 ring-sakura-400/40'
                      : isDone
                        ? 'border-emerald-200/80 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/10'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/60 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          Lição {unitLessonNumber}
                        </span>
                        {isNext && (
                          <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-sakura-600 text-white">
                            Próximo passo
                          </span>
                        )}
                        {isDone && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                            Concluída ✓
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {lesson.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        {lesson.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/60 dark:border-slate-800">
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Clock size={13} /> {lesson.estimatedMinutes} min
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                          <Zap size={13} /> +{lesson.xpReward} XP
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold ${
                          isDone
                            ? 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                            : styles.btn
                        }`}
                      >
                        <Play size={13} />
                        <span>{isDone ? 'Revisar' : 'Iniciar'}</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}

          {/* Mini-Diálogo Interativo de Fechamento do Módulo */}
          <div className="relative pt-1">
            <div
              className={`absolute -left-6 sm:-left-8 top-5 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border-2 ${
                dialogueDone
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : 'bg-indigo-600 border-indigo-600 text-white'
              }`}
            >
              <MessageCircle size={13} />
            </div>

            <Link
              to={`/dialogo/${mod.id}`}
              className="block rounded-2xl border-2 border-dashed border-indigo-300 dark:border-indigo-800/80 bg-gradient-to-r from-indigo-50/60 to-purple-50/50 dark:from-indigo-950/30 dark:to-slate-900 p-4 sm:p-5 hover:border-indigo-400 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      💬 Mini-Diálogo Interativo • {moduleUnitLabel(mod)} • Módulo {mod.number}
                    </span>
                    {dialogueDone && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        Concluído ✓
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {mod.miniDialogue.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {mod.miniDialogue.settingDescription}
                  </p>
                </div>

                <span className="inline-flex items-center self-start sm:self-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shrink-0 shadow-sm">
                  <MessageCircle size={14} />
                  <span>{dialogueDone ? 'Praticar Novamente' : 'Praticar Conversa'}</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
      )}
    </div>
      );
};

/**
 * Página inicial da trilha: tela de seções. Cada unidade (N5, N4) tem um
 * card grande com progresso e botão principal, e abre em página própria
 * (/trilha/n5, /trilha/n4) — nada de N5 e N4 empilhados na mesma página.
 */
export const TrailPage: React.FC = () => {
  const state = useTrailState();
  const { currentUnitKey, nextLesson, unitStats } = state;

  return (
    <div className="space-y-8">
      <TrailHero state={state} />
      <RomajiSelector state={state} />
      <Achievements state={state} />

      <section aria-label="Seções do curso" className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          Seções do curso
        </h2>
        {UNITS.map((unit) => {
          const stats = unitStats(unit);
          const isCurrent = unit.key === currentUnitKey && !stats.completed;
          const status = stats.completed
            ? 'Concluído!'
            : isCurrent
              ? 'Você está aqui'
              : stats.done > 0
                ? 'Em andamento'
                : 'Não iniciado';
          return (
            <article
              key={unit.key}
              className={`relative rounded-3xl border bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm transition-shadow hover:shadow-md ${
                isCurrent
                  ? 'border-sakura-300 dark:border-sakura-700 ring-1 ring-sakura-300/50'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <span
                    className={`inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-full mb-2 ${
                      unit.key === 'n4'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-sakura-600 text-white'
                    }`}
                  >
                    {unit.sectionLabel}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    <Link
                      to={`/trilha/${unit.key}`}
                      className="after:absolute after:inset-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sakura-400 rounded-3xl"
                      aria-label={`Abrir ${unit.label}`}
                    >
                      {unit.label}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                    {unit.subtitle}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-full ${
                    stats.completed
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                      : isCurrent
                        ? 'bg-sakura-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {stats.completed && <CheckCircleIcon size={14} aria-hidden />}
                  {status}
                </span>
              </div>

              <div className="mt-5 space-y-1.5">
                <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span>
                    {stats.modulesDone}/{unit.modules.length} módulos concluídos
                  </span>
                  <span>
                    {stats.done}/{stats.lessons.length} lições ({stats.percent}%)
                  </span>
                </div>
                <div
                  className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={stats.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Progresso da ${unit.label}`}
                >
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${stats.percent}%` }}
                  />
                </div>
              </div>

              <div className="relative z-10 mt-5 flex flex-wrap gap-3">
                {isCurrent ? (
                  <Link
                    to={`/licao/${nextLesson.id}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-sm transition-colors"
                  >
                    <Play size={16} className="fill-white" aria-hidden />
                    Continuar
                  </Link>
                ) : (
                  <Link
                    to={`/trilha/${unit.key}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold text-sm shadow-sm transition-opacity hover:opacity-90"
                  >
                    {stats.completed ? 'Revisar' : 'Abrir'}
                    <ArrowRight size={16} aria-hidden />
                  </Link>
                )}
                {isCurrent && (
                  <Link
                    to={`/trilha/${unit.key}`}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Ver módulos
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};

/**
 * Página de uma unidade (/trilha/n5 ou /trilha/n4): só os módulos daquela
 * unidade, com busca, Continuar e módulos recolhíveis.
 */
export const UnitTrailPage: React.FC = () => {
  const { unit: unitParam } = useParams();
  const state = useTrailState();
  const { progress, nextLesson, currentModule, unitStats } = state;
  const unit = UNITS.find((u) => u.key === unitParam);

  const firstOpenModule = useMemo(() => {
    if (!unit) return undefined;
    return (
      unit.modules.find((m) =>
        m.lessons.some((l) => !progress.completedLessons.includes(l.id))
      ) ?? unit.modules[0]
    );
    // Só o módulo inicial importa; progresso muda durante a visita sem
    // fechar o que o aluno abriu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit?.key]);
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState('');

  if (!unit) return <Navigate to="/" replace />;

  const stats = unitStats(unit);
  const otherUnit = UNITS.find((u) => u.key !== unit.key);
  const searchTerm = normalizeText(query.trim());
  const searching = searchTerm.length > 0;
  const visibleModules = unit.modules.filter(
    (mod) =>
      !searchTerm ||
      normalizeText(
        `${mod.number} ${mod.title} ${mod.description} ${mod.lessons
          .map((l) => `${l.title} ${l.subtitle}`)
          .join(' ')}`
      ).includes(searchTerm)
  );
  const isModuleOpen = (mod: Module) =>
    searching || (openModules[mod.id] ?? mod.id === firstOpenModule?.id);

  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-sakura-600 dark:hover:text-sakura-400"
      >
        <ArrowLeft size={16} aria-hidden />
        Voltar para as seções
      </Link>

      <header className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm">
        <span
          className={`inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-full mb-2 ${
            unit.key === 'n4' ? 'bg-indigo-600 text-white' : 'bg-sakura-600 text-white'
          }`}
        >
          {unit.sectionLabel}
        </span>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              {unit.label}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
              {unit.subtitle}
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {stats.modulesDone}/{unit.modules.length} módulos • {stats.done}/
              {stats.lessons.length} lições ({stats.percent}%)
            </div>
            <div
              className="mt-1.5 h-2.5 w-48 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
              role="progressbar"
              aria-valuenow={stats.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Progresso da ${unit.label}`}
            >
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${stats.percent}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Barra fixa da unidade: busca, outra unidade e continuar */}
      <nav
        aria-label={`Navegação da ${unit.label}`}
        className="sticky top-16 z-20 -mx-1 px-1 py-2 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            aria-current="page"
            className={`px-4 py-2 rounded-full text-sm font-extrabold text-white ${
              unit.key === 'n4' ? 'bg-indigo-600' : 'bg-sakura-600'
            }`}
          >
            {unit.key.toUpperCase()} · {stats.percent}%
          </span>
          {otherUnit && (
            <Link
              to={`/trilha/${otherUnit.key}`}
              className="px-4 py-2 rounded-full text-sm font-extrabold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
            >
              {otherUnit.key.toUpperCase()} · {unitStats(otherUnit).percent}%
            </Link>
          )}
          <label className="relative flex-1 min-w-[160px]">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar módulo ou tema…"
              aria-label="Buscar módulo ou tema"
              className="w-full rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-9 pr-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sakura-400"
            />
          </label>
          <Link
            to={`/licao/${nextLesson.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold transition-colors"
          >
            <Play size={15} className="fill-white" aria-hidden />
            Continuar
          </Link>
        </div>
        {searching && visibleModules.length === 0 && (
          <p className="pt-2 text-sm text-slate-500 dark:text-slate-400">
            Nenhum módulo encontrado para “{query}” na {unit.label}.
          </p>
        )}
      </nav>

      <section aria-label={`Módulos da ${unit.label}`} className="space-y-4">
        {visibleModules.map((mod) => (
          <ModuleCard
            key={mod.id}
            mod={mod}
            unitModules={unit.modules}
            completedLessons={progress.completedLessons}
            completedDialogues={progress.completedDialogues}
            nextLessonId={nextLesson.id}
            currentModuleId={currentModule.id}
            open={isModuleOpen(mod)}
            onToggle={() =>
              setOpenModules((prev) => ({ ...prev, [mod.id]: !isModuleOpen(mod) }))
            }
          />
        ))}
      </section>
    </div>
  );
};
