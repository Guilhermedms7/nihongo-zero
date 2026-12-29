import React, { useEffect, useState } from 'react';
import { AudioButtons } from './AudioButtons';
import { useProgress } from '../context/ProgressContext';

/**
 * Shadowing guiado: ouvir (lento → normal), repetir em voz alta imitando
 * ritmo/entonação, revelar o texto e se autoavaliar. Sem correção
 * automática de fala: o modelo é o espelho, a avaliação é honesta.
 */
export const ShadowingExercise: React.FC<{
  exerciseId: string;
  prompt: string;
  phraseJp: string;
  phraseRomaji: string;
  phrasePt: string;
  explanation: string;
  onSolved: (mistakes: number) => void;
}> = ({ exerciseId, prompt, phraseJp, phraseRomaji, phrasePt, explanation, onSolved }) => {
  const { progress } = useProgress();
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState<null | 'ok' | 'retry'>(null);

  useEffect(() => {
    setRevealed(false);
    setDone(null);
  }, [exerciseId]);

  const finish = (result: 'ok' | 'retry') => {
    if (done) return;
    setDone(result);
    onSolved(result === 'ok' ? 0 : 1);
  };

  return (
    <div className="space-y-5">
      <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
        {prompt}
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-sakura-50 dark:from-slate-800 dark:to-slate-800/70 border border-emerald-200/70 dark:border-slate-700 p-6 flex flex-col items-center gap-3 text-center">
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          1) Ouça devagar e repita junto. 2) Ouça na velocidade normal e repita imitando o
          ritmo. 3) Revele o texto e confira.
        </p>
        <AudioButtons text={phraseJp} size="lg" />
        {revealed ? (
          <div className="space-y-1">
            <p className="font-jp text-2xl font-bold text-slate-900 dark:text-white">{phraseJp}</p>
            {progress.romajiMode !== 'never' && (
              <p className="text-sm font-semibold text-sakura-600 dark:text-sakura-400">
                {phraseRomaji}
              </p>
            )}
            <p className="text-sm text-slate-600 dark:text-slate-300">{phrasePt}</p>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            revelar o texto
          </button>
        )}
      </div>

      {!done ? (
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={!revealed}
            onClick={() => finish('ok')}
            className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm"
          >
            Consegui repetir com o ritmo
          </button>
          <button
            type="button"
            disabled={!revealed}
            onClick={() => finish('retry')}
            className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm"
          >
            Ainda tropeço — vou treinar mais
          </button>
        </div>
      ) : (
        <div className="rounded-2xl p-4 border bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 space-y-1.5">
          <p className="font-bold text-sm">
            {done === 'ok'
              ? '🎙️ Boa! Ritmo e entonação no lugar.'
              : '🎙️ Honestidade registrada: volte a esta frase nos flashcards e repita amanhã.'}
          </p>
          <p className="text-xs sm:text-sm opacity-90">{explanation}</p>
        </div>
      )}
    </div>
  );
};
