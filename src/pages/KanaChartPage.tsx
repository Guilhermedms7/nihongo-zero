import React, { useEffect, useState } from 'react';
import { CheckCircle2, Volume2, X, Sparkles } from 'lucide-react';
import {
  HIRAGANA_LIST,
  KATAKANA_LIST,
  KANA_ROWS_META,
} from '../data/kanaData';
import { KanaCharacter, KanaSystem } from '../types';
import {
  ADVANCED_ROWS_META,
  DAKUTEN_HIRAGANA,
  DAKUTEN_KATAKANA,
  SMALL_KANA_NOTES,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaAdvanced';
import { useProgress } from '../context/ProgressContext';
import { ttsService } from '../services/ttsService';
import { KanaMnemonicCard } from '../components/KanaMnemonicCard';

export const KanaChartPage: React.FC = () => {
  const { progress } = useProgress();
  const [activeTab, setActiveTab] = useState<KanaSystem>('hiragana');
  const [selectedKana, setSelectedKana] = useState<KanaCharacter | null>(null);

  const currentList = activeTab === 'hiragana' ? HIRAGANA_LIST : KATAKANA_LIST;
  const advancedList =
    activeTab === 'hiragana'
      ? [...DAKUTEN_HIRAGANA, ...YOON_HIRAGANA]
      : [...DAKUTEN_KATAKANA, ...YOON_KATAKANA];
  const advancedMastered = advancedList.filter((k) =>
    progress.masteredKana.includes(k.char)
  ).length;

  // Pré-carrega os sons da aba em idle: tocar num kana responde na hora,
  // sem esperar o download do MP3 no clique.
  useEffect(() => {
    const texts = [...currentList, ...advancedList].map((k) => k.char);
    const idle = window.requestIdleCallback?.bind(window);
    if (idle) {
      const handle = idle(() => ttsService.preloadAudio(texts));
      return () => window.cancelIdleCallback?.(handle);
    }
    const timer = window.setTimeout(() => ttsService.preloadAudio(texts), 300);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const renderRow = (rowMeta: { key: string; label: string; description: string }, chars: KanaCharacter[]) => (
    <div
      key={rowMeta.key}
      className="nz-card p-4 sm:p-5 space-y-3"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
          {rowMeta.label}
        </h2>
        <span className="text-xs text-slate-500 dark:text-slate-400">{rowMeta.description}</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3">
        {chars.map((kana) => {
          const isMastered = progress.masteredKana.includes(kana.char);
          const isSelected = selectedKana?.id === kana.id;
          return (
            <button
              key={kana.id}
              type="button"
              onClick={() => handleSelectChar(kana)}
              className={`relative rounded-2xl p-3.5 sm:p-4 border-2 transition-all active:scale-95 flex flex-col items-center justify-center gap-1 group ${
                isSelected
                  ? 'border-sakura-500 bg-sakura-500/10 ring-2 ring-sakura-500/25'
                  : isMastered
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20 hover:border-emerald-400'
                    : 'border-[var(--nz-border)] bg-[var(--nz-inner)] hover:border-sakura-500/40'
              }`}
            >
              {isMastered && (
                <CheckCircle2 size={14} className="absolute top-2 right-2 text-emerald-500" />
              )}
              <Volume2
                size={13}
                className="absolute top-2 left-2 text-slate-300 dark:text-slate-600 group-hover:text-sakura-500 transition-colors"
              />
              <span className="font-jp text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                {kana.char}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-sakura-600 dark:text-sakura-400">
                {kana.romaji}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
  const masteredInTab = currentList.filter((k) =>
    progress.masteredKana.includes(k.char)
  ).length;

  const handleSelectChar = (kana: KanaCharacter) => {
    ttsService.speak(kana.char, 1.0);
    // O cartão do mnemônico mostra a palavra de exemplo: deixa o som pronto.
    ttsService.preloadAudio([kana.exampleWord.jp]);
    setSelectedKana(kana);
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="nz-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Tabela Kana Interativa
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Toque em qualquer letra para ouvir o som na hora, ver o mnemônico em português e acompanhar seu domínio!
            </p>
          </div>

          {/* Abas Hiragana / Katakana */}
          <div className="inline-flex p-1 rounded-2xl nz-inner self-start">
            <button
              type="button"
              onClick={() => {
                setActiveTab('hiragana');
                setSelectedKana(null);
              }}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'hiragana'
                  ? 'bg-sakura-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              あ Hiragana (46)
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('katakana');
                setSelectedKana(null);
              }}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'katakana'
                  ? 'bg-sakura-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              ア Katakana (46)
            </button>
          </div>
        </div>

        {/* Barra de Domínio do Alfabeto Atual */}
        <div className="pt-2 border-t border-[var(--nz-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
            <Sparkles size={16} className="text-emerald-500" />
            <span>
              Dominados em {activeTab === 'hiragana' ? 'Hiragana' : 'Katakana'}:{' '}
              <strong>
                {masteredInTab} de {currentList.length}
              </strong>
            </span>
          </div>
          <div className="w-full sm:w-64 h-2.5 rounded-full bg-[var(--nz-inner)] border border-[var(--nz-border)] overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${Math.round((masteredInTab / currentList.length) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Painel de Detalhes & Mnemônico da Letra Clicada */}
      {selectedKana && (
        <div className="relative animate-fadeIn">
          <button
            type="button"
            onClick={() => setSelectedKana(null)}
            aria-label="Fechar detalhes do Kana"
            className="absolute top-3 right-3 z-10 p-1.5 rounded-xl nz-inner nz-text-2 hover:border-sakura-500/40"
          >
            <X size={16} />
          </button>
          <KanaMnemonicCard kana={selectedKana} showMasterToggle />
        </div>
      )}

      {/* Quadro Completo Organizado por Famílias */}
      <div className="space-y-5">
        {KANA_ROWS_META.map((rowMeta) =>
          renderRow(rowMeta, currentList.filter((k) => k.row === rowMeta.key))
        )}
      </div>

      {/* Kana Avançado: dakuten, handakuten e yoon */}
      <div className="space-y-5">
        <div className="nz-hero p-6 space-y-1">
          <h2 className="text-xl sm:text-2xl font-extrabold">Kana Avançado: aspinhas, bolinha e combinações</h2>
          <p className="text-sm nz-text-2 leading-relaxed">
            Você já conhece as 92 letras básicas. Com duas aspinhas (dakuten), uma bolinha
            (handakuten) e o ゃゅょ pequeno (yoon), o quadro fica completo — é assim que se
            escreve がっこう (escola), でんしゃ (trem) e きょう (hoje). Dominados aqui:{' '}
            <strong>
              {advancedMastered} de {advancedList.length}
            </strong>
          </p>
        </div>
        {ADVANCED_ROWS_META.map((rowMeta) =>
          renderRow(rowMeta, advancedList.filter((k) => k.row === rowMeta.key))
        )}
      </div>

      {/* Sons especiais: っ, ー e vogais longas */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Sons especiais que mudam a palavra
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SMALL_KANA_NOTES.map((note) => (
            <div
              key={note.char}
              className="nz-card p-5 space-y-2"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-jp text-3xl font-extrabold">
                  {note.char}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {note.romaji}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{note.title}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {note.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
