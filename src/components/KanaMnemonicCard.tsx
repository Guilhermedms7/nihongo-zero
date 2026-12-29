import React from 'react';
import { Lightbulb, CheckCircle2, Volume2 } from 'lucide-react';
import { KanaCharacter } from '../types';
import { AudioButtons } from './AudioButtons';
import { useProgress } from '../context/ProgressContext';
import { ttsService } from '../services/ttsService';

interface KanaMnemonicCardProps {
  kana: KanaCharacter;
  showMasterToggle?: boolean;
}

export const KanaMnemonicCard: React.FC<KanaMnemonicCardProps> = ({
  kana,
  showMasterToggle = false,
}) => {
  const { progress, toggleMasteredKana } = useProgress();
  const isMastered = progress.masteredKana.includes(kana.char);

  const handlePlayKana = () => {
    ttsService.speak(kana.char, 1.0);
  };

  const handlePlayExample = () => {
    ttsService.speak(kana.exampleWord.jp, 1.0);
  };

  return (
    <div className="nz-card p-5 flex flex-col justify-between gap-4">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        {/* Caractere Grande Clicável com Áudio */}
        <button
          type="button"
          onClick={handlePlayKana}
          title={`Clique para ouvir ${kana.char} (${kana.romaji})`}
          className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl nz-inner border-2 hover:border-sakura-500/60 active:scale-95 transition-all flex flex-col items-center justify-center relative group cursor-pointer"
        >
          <span className="font-jp text-5xl sm:text-6xl font-bold select-none group-hover:scale-105 transition-transform">
            {kana.char}
          </span>
          <span className="text-xs font-extrabold uppercase tracking-widest text-sakura-600 dark:text-sakura-400 mt-1 flex items-center gap-1">
            <span>{kana.romaji}</span>
            <Volume2 size={12} className="opacity-60 group-hover:opacity-100 transition-opacity" />
          </span>
          {isMastered && (
            <span
              title="Kana dominado!"
              className="absolute -top-2 -right-2 bg-emerald-500 text-white rounded-full p-0.5 shadow"
            >
              <CheckCircle2 size={16} />
            </span>
          )}
        </button>

        {/* Som, Áudio e Mnemônico */}
        <div className="flex-1 text-center sm:text-left space-y-2.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full nz-inner nz-text-2 mr-2">
                {kana.system === 'hiragana' ? 'Hiragana' : 'Katakana'}
              </span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Som: {kana.soundPt}
              </span>
            </div>
            <AudioButtons text={kana.char} size="sm" />
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-left flex items-start gap-2.5">
            <Lightbulb size={18} className="text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              <strong className="text-amber-800 dark:text-amber-100/90">Mnemônico: </strong>
              {kana.mnemonic}
            </p>
          </div>
        </div>
      </div>

      {/* Palavra de Exemplo + Botão opcional de domínio */}
      <div className="pt-3 border-t border-[var(--nz-border)] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handlePlayExample}
          title={`Clique para ouvir o exemplo: ${kana.exampleWord.jp}`}
          className="flex items-center gap-2 hover:opacity-85 transition-opacity cursor-pointer text-left"
        >
          <span className="text-xs text-slate-500 dark:text-slate-400">Exemplo:</span>
          <span className="font-jp font-bold text-base text-slate-900 dark:text-white">
            {kana.exampleWord.jp}
          </span>
          <span className="text-xs font-medium text-sakura-600 dark:text-sakura-400">
            ({kana.exampleWord.romaji})
          </span>
          <span className="text-xs text-slate-600 dark:text-slate-300">
            — {kana.exampleWord.pt}
          </span>
          <AudioButtons text={kana.exampleWord.jp} size="sm" />
        </button>

        {showMasterToggle && (
          <button
            type="button"
            onClick={() => toggleMasteredKana(kana.char)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-colors ${
              isMastered
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                : 'nz-inner nz-text-2 hover:border-emerald-400'
            }`}
          >
            {isMastered ? '✓ Dominado (clique p/ desmarcar)' : 'Marcar como dominado'}
          </button>
        )}
      </div>
    </div>
  );
};
