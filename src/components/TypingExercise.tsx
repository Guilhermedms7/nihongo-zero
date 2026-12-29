import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, Lightbulb, PenLine, XCircle } from 'lucide-react';
import { AudioButtons } from './AudioButtons';
import { isAcceptedAnswer } from '../lib/typing';
import { ttsService } from '../services/ttsService';
import { useProgress } from '../context/ProgressContext';

interface TypingExerciseProps {
  exerciseId: string;
  prompt: string;
  promptJp?: string;
  promptRomaji?: string;
  acceptedAnswers: string[];
  answerJp: string;
  answerRomaji: string;
  answerPt?: string;
  hint?: string;
  explanation: string;
  onSolved: (mistakes: number) => void;
}

/**
 * Exercício de produção: o aluno DIGITA a resposta em kana ou romaji.
 * Correção tolerante via src/lib/typing.ts. "Mostrar resposta" revela a
 * forma certa, mas o aluno ainda precisa digitá-la para avançar —
 * produzir, não só reconhecer.
 */
export const TypingExercise: React.FC<TypingExerciseProps> = ({
  exerciseId,
  prompt,
  promptJp,
  promptRomaji,
  acceptedAnswers,
  answerJp,
  answerRomaji,
  answerPt,
  hint,
  explanation,
  onSolved,
}) => {
  const { progress } = useProgress();
  const hideRomaji = progress.romajiMode === 'never';
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setValue('');
    setStatus('idle');
    setAttempts(0);
    setShowHint(false);
    setRevealed(false);
  }, [exerciseId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'correct' || !value.trim()) return;
    if (isAcceptedAnswer(value, acceptedAnswers)) {
      setStatus('correct');
      ttsService.speak(answerJp, 1.0);
      onSolved(attempts);
    } else {
      setStatus('wrong');
      setAttempts((n) => n + 1);
    }
  };

  return (
    <div className="space-y-5">
      <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
        {prompt}
      </p>

      {promptJp && (
        <div className="w-full bg-slate-100/80 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 flex flex-col items-center justify-center gap-1">
          <span className="font-jp text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {promptJp}
          </span>
          {promptRomaji && !hideRomaji && (
            <span className="text-sm font-medium text-sakura-600 dark:text-sakura-400">
              {promptRomaji}
            </span>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <label
          htmlFor={`typing-${exerciseId}`}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
        >
          <PenLine size={14} />
          <span>Digite em kana ou romaji</span>
        </label>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            id={`typing-${exerciseId}`}
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (status === 'wrong') setStatus('idle');
            }}
            disabled={status === 'correct'}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            lang="ja"
            placeholder="Ex.: ありがとう ou arigatou"
            aria-invalid={status === 'wrong'}
            className={`flex-1 px-4 py-3.5 rounded-2xl border-2 bg-white dark:bg-slate-900 text-lg font-jp font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none transition-colors ${
              status === 'correct'
                ? 'border-emerald-500'
                : status === 'wrong'
                  ? 'border-rose-400'
                  : 'border-slate-200 dark:border-slate-700 focus:border-sakura-400'
            }`}
          />
          {status !== 'correct' && (
            <button
              type="submit"
              disabled={!value.trim()}
              className="px-6 py-3.5 rounded-2xl font-bold text-sm bg-sakura-600 hover:bg-sakura-700 disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-sm transition-all"
            >
              Verificar
            </button>
          )}
        </div>
      </form>

      {status !== 'correct' && (
        <div className="flex flex-wrap gap-2">
          {hint && !showHint && (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs font-semibold text-amber-800 dark:text-amber-300"
            >
              <Lightbulb size={13} />
              <span>Ver dica</span>
            </button>
          )}
          {!revealed && attempts >= 2 && (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <Eye size={13} />
              <span>Mostrar resposta</span>
            </button>
          )}
        </div>
      )}

      {showHint && hint && status !== 'correct' && (
        <p className="text-sm text-amber-800 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 rounded-2xl px-4 py-3">
          💡 {hint}
        </p>
      )}

      {revealed && status !== 'correct' && (
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Resposta — digite para fixar
            </p>
            <p className="font-jp font-bold text-xl text-slate-900 dark:text-white">
              {answerJp}{' '}
              <span className="font-sans text-sm font-medium text-sakura-600 dark:text-sakura-400">
                {hideRomaji ? '' : `(${answerRomaji})`}{answerPt ? ` — ${answerPt}` : ''}
              </span>
            </p>
          </div>
          <AudioButtons text={answerJp} size="sm" />
        </div>
      )}

      {status === 'wrong' && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-4 flex items-start gap-2.5 text-sm text-rose-900 dark:text-rose-200">
          <XCircle size={18} className="text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Ainda não é essa forma. Tente de novo!</p>
            <p className="opacity-90">
              Confira vogais longas (ou/oo), o ん (n) e as partículas. Maiúsculas e espaços não
              importam — pode responder em kana ou romaji.
            </p>
          </div>
        </div>
      )}

      {status === 'correct' && (
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 space-y-3">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="text-emerald-600 dark:text-emerald-400 shrink-0" size={22} />
              <div>
                <p className="font-bold text-emerald-900 dark:text-emerald-200">
                  Isso! Você escreveu em japonês. 🎉
                </p>
                <p className="font-jp font-bold text-lg text-slate-900 dark:text-white mt-0.5">
                  {answerJp}{' '}
                  <span className="font-sans text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    {hideRomaji ? '' : `(${answerRomaji})`}{answerPt ? ` — ${answerPt}` : ''}
                  </span>
                </p>
              </div>
            </div>
            <AudioButtons text={answerJp} size="sm" />
          </div>
          <p className="text-xs sm:text-sm text-emerald-900/90 dark:text-emerald-200/90">
            {explanation}
          </p>
        </div>
      )}
    </div>
  );
};
