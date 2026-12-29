import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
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
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { VoiceFallbackBanner } from './VoiceFallbackBanner';

export const Layout: React.FC = () => {
  const { progress, toggleRomajiMode, toggleTheme } = useProgress();

  const navItems = [
    { to: '/', label: 'Trilha', icon: Map, end: true },
    { to: '/kana', label: 'Quadro Kana', icon: Grid, end: false },
    { to: '/kanji', label: 'Kanji', icon: BookOpen, end: false },
    { to: '/revisao', label: 'Flashcards', icon: Layers, end: false },
    { to: '/configuracoes', label: 'Backup & Ajustes', icon: Settings, end: false },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-20 md:pb-8">
      <VoiceFallbackBanner />

      {/* Header Superior Fixo */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-white/85 dark:bg-slate-900/85 border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          {/* Marca */}
          <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-sakura-600 text-white flex items-center justify-center font-jp font-extrabold text-lg shadow-sm">
              あ
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-base sm:text-lg tracking-tight block">
                Nihongo<span className="text-sakura-600 dark:text-sakura-400">Zero</span>
              </span>
              <span className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400">
                Japonês do absoluto zero
              </span>
            </div>
          </NavLink>

          {/* Navegação Desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                      isActive
                        ? 'bg-sakura-50 dark:bg-slate-800 text-sakura-700 dark:text-rose-300'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Indicadores + Botão Global de Romaji + Tema */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Ofensiva (Streak) */}
            <div
              title="Ofensiva de dias seguidos estudando"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/70 dark:border-orange-800/50 text-orange-700 dark:text-orange-300 text-xs font-bold"
            >
              <Flame size={15} className="text-orange-500 fill-orange-500" />
              <span>{progress.streakDays}</span>
            </div>

            {/* XP */}
            <div
              title="Pontos de Experiência acumulados"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/50 text-amber-700 dark:text-amber-300 text-xs font-bold"
            >
              <Zap size={15} className="text-amber-500 fill-amber-500" />
              <span>{progress.xp}</span>
            </div>

            {/* Botão Global de Romaji */}
            <button
              type="button"
              onClick={toggleRomajiMode}
              title={
                progress.romajiMode === 'always'
                  ? 'Modo atual: Mostrar Romaji sempre. Clique para o modo Inteligente (esconde o Romaji dos Kanas já aprendidos).'
                  : progress.romajiMode === 'smart'
                    ? 'Modo atual: Inteligente. Clique para o modo Nunca (Romaji só ao clicar em "ver romaji").'
                    : 'Modo atual: Nunca mostrar Romaji automaticamente. Clique para mostrar Romaji sempre.'
              }
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                progress.romajiMode !== 'always'
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Languages size={15} />
              <span className="hidden lg:inline">
                {progress.romajiMode === 'always'
                  ? 'Romaji: Sempre'
                  : progress.romajiMode === 'smart'
                    ? 'Romaji: Inteligente'
                    : 'Romaji: Nunca'}
              </span>
              <span className="lg:hidden">
                {progress.romajiMode === 'always'
                  ? 'ABC'
                  : progress.romajiMode === 'smart'
                    ? 'あ/A'
                    : 'あ'}
              </span>
            </button>

            {/* Dark / Light Mode */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Alternar tema claro ou escuro"
              title={progress.theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sakura-400 transition-colors"
            >
              {progress.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-8">
        <Outlet />
      </main>

      {/* Navegação Inferior Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-4 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'text-sakura-600 dark:text-sakura-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.label.split(' ')[0]}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
