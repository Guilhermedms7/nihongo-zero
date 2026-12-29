import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, XCircle, Headphones } from 'lucide-react';
import { ChoiceOption, FuriganaSegment } from '../types';
import { FuriganaText } from './FuriganaText';
import { AudioButtons } from './AudioButtons';
import { useProgress } from '../context/ProgressContext';
import { shouldDisplayRomaji } from '../utils/romajiHelper';
import { ttsService } from '../services/ttsService';
import { createSessionSeed, seededShuffle } from '../lib/shuffle';

interface QuizExerciseProps {
  exerciseId: string;
  mode: 'multiple-choice' | 'audio-listen';
  prompt: string;
  highlightJp?: string;
  highlightRomaji?: string;
  audioText?: string;
  options: ChoiceOption[];
  explanation: string;
  onSolved: (mistakes: number) => void;
  readingSegments?: FuriganaSegment[];
  readingTranslationPt?: string;
  timeLimitSec?: number;
  audioOnce?: boolean;
  examSection?: string;
}

export const QuizExercise: React.FC<QuizExerciseProps> = ({
  exerciseId,
  mode,
  prompt,
  highlightJp,
  highlightRomaji,
  audioText,
  options,
  explanation,
  onSolved,
  readingSegments,
  readingTranslationPt,
  timeLimitSec,
  audioOnce,
  examSection,
}) => {
  const { progress } = useProgress();
  // Seed sorteada uma vez por entrada na lição: a ordem embaralhada fica
  // estável ao errar/tentar de novo e muda numa próxima visita.
  const [sessionSeed] = useState(createSessionSeed);
  const displayOptions = useMemo(
    () => seededShuffle(options, `${sessionSeed}:${exerciseId}`),
    [options, sessionSeed, exerciseId]
  );
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [triedWrongIds, setTriedWrongIds] = useState<Set<string>>(new Set());
  const [secondsLeft, setSecondsLeft] = useState<number | null>(timeLimitSec ?? null);
  const [timedOut, setTimedOut] = useState(false);
  const [audioPlayed, setAudioPlayed] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);

  useEffect(() => {
    setSelectedOptionId(null);
    setSolved(false);
    setWrongAttempts(0);
    setTriedWrongIds(new Set());
    setSecondsLeft(timeLimitSec ?? null);
    setTimedOut(false);
    setAudioPlayed(false);
    setShowTranslation(false);
    if (mode === 'audio-listen' && audioText && !audioOnce) {
      // Reproduz suavemente ao entrar no exercício de escuta
      const timer = window.setTimeout(() => {
        ttsService.speak(audioText, 1.0);
      }, 250);
      return () => window.clearTimeout(timer);
    }
  }, [exerciseId, mode, audioText, audioOnce, timeLimitSec]);

  const selectedOption = options.find((o) => o.id === selectedOptionId) ?? null;

  // Cronômetro de prova: ao zerar sem acerto, conta como erro, revela a
  // explicação e libera o passo (o placar do simulado usa a 1ª tentativa).
  useEffect(() => {
    if (secondsLeft === null || solved || timedOut) return;
    if (secondsLeft <= 0) {
      setTimedOut(true);
      onSolved(wrongAttempts + 1);
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => (s === null ? s : s - 1)), 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, solved, timedOut]);

  const handleSelect = (opt: ChoiceOption) => {
    if (solved || timedOut) return;
    setSelectedOptionId(opt.id);
    if (opt.jp) {
      ttsService.speak(opt.jp, 1.0);
    }
    if (opt.isCorrect) {
      setSolved(true);
      onSolved(wrongAttempts);
    } else if (!triedWrongIds.has(opt.id)) {
      setWrongAttempts((n) => n + 1);
      setTriedWrongIds((prev) => new Set(prev).add(opt.id));
    }
  };

  return (
    <div className="space-y-5">
      <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
        {prompt}
      </p>

      {(examSection || secondsLeft !== null) && (
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          {examSection && (
            <span className="px-2.5 py-1 rounded-full bg-sakura-100 dark:bg-sakura-950 text-sakura-700 dark:text-sakura-300">
              Seção: {examSection}
            </span>
          )}
          {secondsLeft !== null && !solved && (
            <span
              className={`px-2.5 py-1 rounded-full ${
                secondsLeft <= 10
                  ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
              aria-live="polite"
            >
              ⏱ {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
            </span>
          )}
          {timedOut && (
            <span className="px-2.5 py-1 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
              Tempo esgotado — contou como erro
            </span>
          )}
        </div>
      )}

      {readingSegments && (
        <div className="rounded-2xl bg-amber-50/80 dark:bg-slate-800/70 border border-amber-200/80 dark:border-slate-700 p-5">
          <FuriganaText segments={readingSegments} />
          {audioText && !audioOnce && (
            <div className="mt-2">
              <AudioButtons text={audioText} size="sm" />
            </div>
          )}
          {(solved || timedOut) && readingTranslationPt && (
            showTranslation ? (
              <p className="text-sm text-slate-600 dark:text-slate-300 border-t border-amber-200/70 dark:border-slate-700 pt-2 mt-2">
                {readingTranslationPt}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => setShowTranslation(true)}
                className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline mt-1"
              >
                mostrar tradução
              </button>
            )
          )}
        </div>
      )}

      {/* Destaque de Caractere / Palavra Clicável */}
      {highlightJp && (
        <button
          type="button"
          onClick={() => audioText && ttsService.speak(audioText, 1.0)}
          title={audioText ? 'Clique para ouvir' : undefined}
          className="w-full bg-slate-100/80 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 hover:border-sakura-400 dark:hover:border-sakura-400 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer group transition-all"
        >
          <span className="font-jp text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white group-hover:scale-105 transition-transform">
            {highlightJp}
          </span>
          {highlightRomaji &&
            progress.romajiMode !== 'never' &&
            shouldDisplayRomaji(highlightJp, progress.romajiMode, progress.masteredKana) &&
            solved && (
              <span className="text-sm font-semibold text-sakura-600 dark:text-sakura-400">
                {highlightRomaji}
              </span>
            )}
          {audioText && <AudioButtons text={audioText} size="md" />}
        </button>
      )}

      {/* Caixa de Escuta de Áudio */}
      {mode === 'audio-listen' && audioText && (
        <div className="bg-gradient-to-r from-sakura-50 to-sakura-50 dark:from-slate-800 dark:to-slate-800/70 border border-sakura-200/70 dark:border-slate-700 rounded-2xl p-6 flex flex-col items-center gap-3 text-center">
          <div className="w-12 h-12 rounded-full bg-sakura-600 text-white flex items-center justify-center shadow">
            <Headphones size={24} />
          </div>
          {audioOnce ? (
            <>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Condições de prova: o áudio toca <strong>uma única vez</strong>, sem repetir.
                Leia as alternativas antes de ouvir.
              </p>
              <button
                type="button"
                disabled={audioPlayed}
                onClick={() => {
                  setAudioPlayed(true);
                  ttsService.speak(audioText, 1.0);
                }}
                className="px-5 py-2.5 rounded-2xl bg-sakura-600 hover:bg-sakura-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm"
              >
                {audioPlayed ? 'Áudio já tocou' : '▶ Ouvir (uma vez)'}
              </button>
            </>
          ) : (
            <>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Ouça em velocidade normal (1.0x) ou lenta (0.65x):
              </p>
              <AudioButtons text={audioText} size="lg" />
            </>
          )}
        </div>
      )}

      {/* Opções de Múltipla Escolha */}
      <div className="grid grid-cols-1 gap-3">
        {displayOptions.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          const showRomaji =
            opt.jp && opt.romaji && progress.romajiMode !== 'never' && (mode !== 'audio-listen' || solved)
              ? shouldDisplayRomaji(opt.jp, progress.romajiMode, progress.masteredKana)
              : false;

          let cardClass =
            'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-sakura-400 dark:hover:border-sakura-500';
          if (isSelected && opt.isCorrect) {
            cardClass =
              'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 ring-2 ring-emerald-500/30';
          } else if (isSelected && !opt.isCorrect) {
            cardClass =
              'border-rose-500 bg-rose-50 dark:bg-rose-950/40 ring-2 ring-rose-500/30';
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt)}
              disabled={solved || timedOut || triedWrongIds.has(opt.id)}
              aria-pressed={isSelected}
              aria-label={opt.label}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${cardClass}`}
            >
              <div className="flex flex-col">
                <span className="font-jp font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                  {opt.label}
                </span>
                {showRomaji && opt.romaji && !opt.label.includes(opt.romaji) && (
                  <span className="text-xs font-medium text-sakura-600 dark:text-sakura-400">
                    {opt.romaji}
                  </span>
                )}
              </div>

              {isSelected && opt.isCorrect && (
                <CheckCircle2 className="text-emerald-600 dark:text-emerald-400 shrink-0" size={22} />
              )}
              {isSelected && !opt.isCorrect && (
                <XCircle className="text-rose-600 dark:text-rose-400 shrink-0" size={22} />
              )}
            </button>
          );
        })}
      </div>

      {timedOut && !solved && (
        <div className="rounded-2xl p-4 border bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200 space-y-1.5">
          <p className="font-bold text-sm">
            ⏱ O tempo acabou. A resposta certa era:{' '}
            {options.find((o) => o.isCorrect)?.label}
          </p>
          <p className="text-xs sm:text-sm opacity-90">{explanation}</p>
        </div>
      )}

      {/* Feedback Explicativo */}
      {selectedOption && (
        <div
          className={`rounded-2xl p-4 border space-y-1.5 ${
            selectedOption.isCorrect
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}
        >
          <p className="font-bold text-sm">{selectedOption.feedback}</p>
          {(selectedOption.isCorrect || wrongAttempts >= 2) && (
            <p className="text-xs sm:text-sm opacity-90">{explanation}</p>
          )}
          {!selectedOption.isCorrect && (
            <p className="text-xs font-semibold pt-1">
              {wrongAttempts >= 2
                ? '👉 Use a explicação acima e tente de novo!'
                : '👉 Tente outra alternativa — a explicação completa aparece após o acerto (ou no segundo erro). Erros reduzem o XP da lição.'}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
