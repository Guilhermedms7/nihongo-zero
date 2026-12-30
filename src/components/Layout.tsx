import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Map,
  Grid,
  Layers,
  Settings,
  Flame,
  Zap,
  Sun,
  Moon,
  Languages,
  BookOpen,
  Target,
  ChevronRight,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { todayLocalISO } from '../lib/dates';
import { VoiceFallbackBanner } from './VoiceFallbackBanner';

const PAGE_TITLES: [RegExp, string][] = [
  [/^\/$/, 'Trilha de Estudos'],
  [/^\/trilha\/n5/, 'Seção 1 · N5'],
  [/^\/trilha\/n4/, 'Seção 2 · N4'],
  [/^\/licao\//, 'Lição'],
  [/^\/dialogo\//, 'Diálogo'],
  [/^\/kana/, 'Quadro Kana'],
  [/^\/kanji/, 'Kanji'],
  [/^\/revisao/, 'Flashcards'],
  [/^\/configuracoes/, 'Backup & Ajustes'],
];

interface NavItem {
  to: string;
  label: string;
  icon: typeof Map;
  end: boolean;
  badge?: number;
}

export const Layout: React.FC = () => {
  const { progress, toggleRomajiMode, toggleTheme } = useProgress();
  const { pathname } = useLocation();
  const pageTitle = PAGE_TITLES.find(([re]) => re.test(pathname))?.[1] ?? 'Trilha';

  const today = todayLocalISO();
  const dueCount = Object.values(progress.srsCards).filter(
    (c) => c.lastReviewedDate !== null && c.dueDate <= today
  ).length;
  const reviewsToday =
    progress.reviewsToday?.date === today ? progress.reviewsToday.count : 0;

  const studyNav: NavItem[] = [
    { to: '/', label: 'Trilha', icon: Map, end: true },
    { to: '/kana', label: 'Quadro Kana', icon: Grid, end: false },
    { to: '/kanji', label: 'Kanji', icon: BookOpen, end: false },
  ];
  const practiceNav: NavItem[] = [
    { to: '/revisao', label: 'Flashcards', icon: Layers, end: false, badge: dueCount },
  ];
  const allNav: NavItem[] = [...studyNav, ...practiceNav, { to: '/configuracoes', label: 'Ajustes', icon: Settings, end: false }];

  const navLink = (item: NavItem) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.end}
        className={({ isActive }) =>
          `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
            isActive
              ? 'bg-[var(--nz-accent-soft)] text-[var(--nz-text)] border border-[var(--nz-accent-border)]'
              : 'text-[var(--nz-text-2)] border border-transparent hover:bg-[var(--nz-accent-soft)] hover:text-[var(--nz-text)]'
          }`
        }
      >
        {({ isActive }) => (
          <>
            {isActive && (
              <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r bg-sakura-600" aria-hidden />
            )}
            <Icon size={18} strokeWidth={1.7} className={isActive ? 'text-sakura-500' : ''} />
            <span className="flex-1">{item.label}</span>
            {(item.badge ?? 0) > 0 && (
              <span className="nz-seal" aria-label={`${item.badge} cartões vencidos`}>
                {item.badge}
              </span>
            )}
          </>
        )}
      </NavLink>
    );
  };

  const logo = (
    <NavLink to="/" className="flex items-center gap-2.5 shrink-0" aria-label="nihongo-zero — início">
      <span className="w-9 h-9 rounded-xl bg-sakura-600 text-white flex items-center justify-center font-jp font-extrabold text-lg shadow-[0_8px_24px_rgba(229,23,70,0.35)]">
        あ
      </span>
      {/* No celular estreito fica só o ícone: o nome voltaria a esmagar as
          pílulas do topo. A partir de 430px (e na sidebar) ele aparece. */}
      <span className="leading-tight hidden min-[430px]:block">
        <span className="font-extrabold text-[15px] tracking-tight block whitespace-nowrap text-[var(--nz-text)]">
          nihongo<span className="text-sakura-500">-zero</span>
        </span>
        <span className="hidden md:block text-[11px] nz-text-2 whitespace-nowrap">Japonês do absoluto zero</span>
      </span>
    </NavLink>
  );

  return (
    <div className="min-h-screen flex bg-[var(--nz-bg)] text-[var(--nz-text)]">
      {/* Sidebar desktop */}
      <aside className="hidden md:flex w-[260px] shrink-0 flex-col sticky top-0 h-screen border-r border-[var(--nz-border)] bg-[var(--nz-sidebar)] px-3.5 py-5">
        <div className="px-2 pb-6">{logo}</div>
        <p className="px-2.5 pb-2 text-[11px] font-bold uppercase tracking-wider nz-text-2">Estudo</p>
        <nav className="space-y-1" aria-label="Estudo">{studyNav.map(navLink)}</nav>
        <p className="px-2.5 pt-5 pb-2 text-[11px] font-bold uppercase tracking-wider nz-text-2">Prática</p>
        <nav className="space-y-1" aria-label="Prática">{practiceNav.map(navLink)}</nav>
        <div className="mt-auto">
          {navLink({ to: '/configuracoes', label: 'Backup & Ajustes', icon: Settings, end: false })}
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-8">
        <VoiceFallbackBanner />
        {/* Top bar */}
        <header className="sticky top-0 z-30 backdrop-blur-md bg-[var(--nz-bg)]/90 border-b border-[var(--nz-border)]">
          <div className="max-w-[1200px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 shrink-0">
              <span className="md:hidden">{logo}</span>
              <nav aria-label="Breadcrumb" className="hidden md:flex items-center gap-1.5 text-sm nz-text-2">
                <span>Início</span>
                <ChevronRight size={14} aria-hidden />
                <span className="font-bold text-[var(--nz-text)]">{pageTitle}</span>
              </nav>
            </div>
            {/* Pílulas compactas no celular (ícone + número): com os rótulos
                por extenso elas somavam mais que 360px e se sobrepunham. */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <span className="nz-pill" title="Ofensiva de dias seguidos estudando" aria-label={`Ofensiva: ${progress.streakDays} dias`}>
                <Flame size={14} className="text-amber-500 shrink-0" />
                {progress.streakDays}
                <span className="hidden sm:inline">dias</span>
              </span>
              <span className="nz-pill" title="Pontos de experiência acumulados" aria-label={`${progress.xp} XP acumulados`}>
                <Zap size={14} className="text-amber-400 shrink-0" />
                {progress.xp}
                <span className="hidden sm:inline">XP</span>
              </span>
              <span className="nz-pill hidden sm:inline-flex" title="Meta diária de revisões" aria-label={`Revisões de hoje: ${reviewsToday} de ${progress.dailyReviewGoal}`}>
                <Target size={14} className="text-sakura-500" /> {reviewsToday}/{progress.dailyReviewGoal}
              </span>
              <button
                type="button"
                onClick={toggleRomajiMode}
                title={
                  progress.romajiMode === 'always'
                    ? 'Romaji: Sempre. Clique para o modo Inteligente.'
                    : progress.romajiMode === 'smart'
                      ? 'Romaji: Inteligente. Clique para o modo Nunca.'
                      : 'Romaji: Nunca. Clique para mostrar sempre.'
                }
                className="nz-pill hover:border-[var(--nz-accent-border)] transition-colors"
              >
                <Languages size={14} className="text-sakura-500" />
                <span className="hidden lg:inline">
                  {progress.romajiMode === 'always' ? 'Romaji: Sempre' : progress.romajiMode === 'smart' ? 'Romaji: Inteligente' : 'Romaji: Nunca'}
                </span>
                <span className="lg:hidden font-jp">
                  {progress.romajiMode === 'always' ? 'ABC' : progress.romajiMode === 'smart' ? 'あ/A' : 'あ'}
                </span>
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Alternar tema claro ou escuro"
                title={progress.theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
                className="nz-pill !px-2.5 hover:border-[var(--nz-accent-border)] transition-colors"
              >
                {progress.theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-7">
          <Outlet />
        </main>
      </div>

      {/* Navegação inferior mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--nz-sidebar)]/95 backdrop-blur-md border-t border-[var(--nz-border)] pb-[env(safe-area-inset-bottom)]" aria-label="Navegação principal">
        <div className="grid grid-cols-5 h-16">
          {allNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 px-0.5 text-[11px] font-semibold transition-colors ${
                    isActive ? 'text-sakura-500' : 'text-[var(--nz-text-2)]'
                  }`
                }
              >
                <span className="relative">
                  <Icon size={20} strokeWidth={1.7} />
                  {(item.badge ?? 0) > 0 && (
                    <span
                      className="absolute -top-1.5 -right-2.5 min-w-4 h-4 px-0.5 rounded-full bg-sakura-600 text-white text-[9px] font-extrabold flex items-center justify-center"
                      aria-label={`${item.badge} cartões vencidos`}
                    >
                      {item.badge}
                    </span>
                  )}
                </span>
                <span className="max-w-full truncate">{item.label.split(' ')[0]}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
