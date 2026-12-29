import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Puzzle } from 'lucide-react';
import { PhraseToken } from '../types';
import { useProgress } from '../context/ProgressContext';
import { shouldDisplayRomaji } from '../utils/romajiHelper';
import { AudioButtons } from './AudioButtons';
import { ttsService } from '../services/ttsService';

interface BlockBuilderExerciseProps {
  exerciseId: string;
  promptPt: string;
  contextTip?: string;
  availableBlocks: PhraseToken[];
  correctOrderIds: string[];
  fullJp: string;
  fullRomaji: string;
  explanation: string;
  onSolved: () => void;
}

export const BlockBuilderExercise: React.FC<BlockBuilderExerciseProps> = ({
  exerciseId,
  promptPt,
  contextTip,
  availableBlocks,
  correctOrderIds,
  fullJp,
  fullRomaji,
  explanation,
  onSolved,
}) => {
  const { progress } = useProgress();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  useEffect(() => {
    setSelectedIds([]);
    setStatus('idle');
  }, [exerciseId]);

  const blockMap = Object.fromEntries(availableBlocks.map((b) => [b.id, b]));
  const remainingBlocks = availableBlocks.filter((b) => !selectedIds.includes(b.id));

  const handleAddBlock = (block: PhraseToken) => {
    if (status === 'correct') return;
    ttsService.speak(block.jp, 1.0);
    setSelectedIds((prev) => [...prev, block.id]);
    setStatus('idle');
  };

  const handleRemoveBlock = (id: string) => {
    if (status === 'correct') return;
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    setStatus('idle');
  };

  const handleReset = () => {
    setSelectedIds([]);
    setStatus('idle');
  };

  const handleCheck = () => {
    const isExactMatch =
      selectedIds.length === correctOrderIds.length &&
      selectedIds.every((id, idx) => id === correctOrderIds[idx]);

    if (isExactMatch) {
      setStatus('correct');
      ttsService.speak(fullJp, 1.0);
      onSolved();
    } else {
      setStatus('wrong');
    }
  };

  return (
    <div className="space-y-5">
      {/* Frase em Português */}
      <div className="bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/50 rounded-2xl p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">
          <Puzzle size={15} />
          <span>Monte em japonês na ordem correta</span>
        </div>
        <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          &ldquo;{promptPt}&rdquo;
        </p>
        {contextTip && (
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2">
            💡 {contextTip}
          </p>
        )}
      </div>

      {/* Área de Montagem (Slots) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Sua frase (clique num bloco colocado para remover):
          </span>
          {selectedIds.length > 0 && status !== 'correct' && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-sakura-600 dark:text-slate-400 dark:hover:text-sakura-400"
            >
              <RotateCcw size={13} />
              <span>Limpar</span>
            </button>
          )}
        </div>

        <div
          className={`min-h-[84px] rounded-2xl border-2 border-dashed p-3.5 flex flex-wrap items-center gap-2.5 transition-colors ${
            status === 'correct'
              ? 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20'
              : status === 'wrong'
                ? 'border-rose-400 bg-rose-50/50 dark:bg-rose-950/20'
                : 'border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60'
          }`}
        >
          {selectedIds.length === 0 ? (
            <span className="text-sm text-slate-400 dark:text-slate-500 mx-auto">
              Toque nos blocos abaixo na sequência japonesa...
            </span>
          ) : (
            selectedIds.map((id) => {
              const b = blockMap[id];
              if (!b) return null;
              const showRomaji = shouldDisplayRomaji(
                b.jp,
                progress.romajiMode,
                progress.masteredKana
              );
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handleRemoveBlock(b.id)}
                  disabled={status === 'correct'}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border-2 border-indigo-400 dark:border-indigo-500 shadow-sm flex flex-col items-center transition-transform active:scale-95"
                >
                  <span className="font-jp font-bold text-lg text-slate-900 dark:text-white">
                    {b.jp}
                  </span>
                  {showRomaji && (
                    <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                      {b.romaji}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Banco de Blocos Disponíveis */}
      <div>
        <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
          Blocos disponíveis:
        </span>
        <div className="flex flex-wrap gap-2.5">
          {remainingBlocks.map((b) => {
            const showRomaji = shouldDisplayRomaji(
              b.jp,
              progress.romajiMode,
              progress.masteredKana
            );
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => handleAddBlock(b)}
                disabled={status === 'correct'}
                className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sakura-400 dark:hover:border-sakura-500 shadow-sm hover:shadow transition-all active:scale-95 flex flex-col items-center"
              >
                <span className="font-jp font-bold text-lg text-slate-900 dark:text-white">
                  {b.jp}
                </span>
                {showRomaji && (
                  <span className="text-xs font-medium text-sakura-600 dark:text-sakura-400">
                    {b.romaji}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Botão Verificar */}
      {status !== 'correct' && (
        <button
          type="button"
          onClick={handleCheck}
          disabled={selectedIds.length === 0}
          className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm bg-sakura-600 hover:bg-sakura-700 disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-sm transition-all"
        >
          Verificar Ordem
        </button>
      )}

      {/* Feedback de Erro Explicativo */}
      {status === 'wrong' && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-4 flex items-start gap-3">
          <XCircle className="text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-rose-900 dark:text-rose-200 space-y-1">
            <p className="font-bold">Quase lá! Confira a ordem das peças:</p>
            <p>
              Lembre-se de que em japonês as partículas vêm <strong>depois</strong> da palavra que marcam, e o verbo/fechamento (como <em>desu</em>, <em>kudasai</em> ou <em>-masu</em>) vai sempre no <strong>final</strong>! Toque num bloco acima para ajustá-lo.
            </p>
          </div>
        </div>
      )}

      {/* Feedback de Acerto */}
      {status === 'correct' && (
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 space-y-3">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="text-emerald-600 dark:text-emerald-400 shrink-0" size={22} />
              <div>
                <p className="font-bold text-emerald-900 dark:text-emerald-200">
                  Mandou muito bem! Ordem japonesa perfeita!
                </p>
                <p className="font-jp font-bold text-lg text-slate-900 dark:text-white mt-0.5">
                  {fullJp}{' '}
                  <span className="font-sans text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    ({fullRomaji})
                  </span>
                </p>
              </div>
            </div>
            <AudioButtons text={fullJp} size="sm" />
          </div>
          <p className="text-xs sm:text-sm text-emerald-900/90 dark:text-emerald-200/90">
            {explanation}
          </p>
        </div>
      )}
    </div>
  );
};
