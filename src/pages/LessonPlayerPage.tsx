import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Lightbulb,
  Trophy,
  MessageCircle,
} from 'lucide-react';
import {
  LESSON_BY_ID,
  MODULE_BY_ID,
  ALL_LESSONS,
  moduleUnit,
  moduleUnitLabel,
} from '../data/modulesData';
import { KANA_BY_ID } from '../data/kanaData';
import { ADVANCED_KANA_BY_ID } from '../data/kanaAdvanced';
import { VOCAB_BY_ID } from '../data/vocabularyData';
import { useProgress } from '../context/ProgressContext';
import { KanaMnemonicCard } from '../components/KanaMnemonicCard';
import { JapaneseText } from '../components/JapaneseText';
import { AudioButtons } from '../components/AudioButtons';
import { QuizExercise } from '../components/QuizExercise';
import { BlockBuilderExercise } from '../components/BlockBuilderExercise';
import { TypingExercise } from '../components/TypingExercise';
import { ShadowingExercise } from '../components/ShadowingExercise';

export const LessonPlayerPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { completeLesson } = useProgress();

  const lesson = lessonId ? LESSON_BY_ID[lessonId] : undefined;
  const moduleObj = lesson ? MODULE_BY_ID[lesson.moduleId] : undefined;

  const [stepIndex, setStepIndex] = useState(0);
  const [solvedExerciseIds, setSolvedExerciseIds] = useState<Set<string>>(() => new Set());
  const [exerciseMistakes, setExerciseMistakes] = useState<Record<string, number>>({});
  const [theoryExpanded, setTheoryExpanded] = useState(false);
  const [finishedStats, setFinishedStats] = useState<{
    xpGained: number;
    newlyUnlockedKana: string[];
  } | null>(null);

  useEffect(() => {
    setStepIndex(0);
    setSolvedExerciseIds(new Set());
    setExerciseMistakes({});
    setFinishedStats(null);
    setTheoryExpanded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lessonId]);

  if (!lesson || !moduleObj) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-lg font-bold">Lição não encontrada.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sakura-600 text-white font-semibold text-sm"
        >
          <ArrowLeft size={16} /> Voltar para a Trilha
        </Link>
      </div>
    );
  }

  const totalSteps = lesson.steps.length;
  const currentStep = lesson.steps[stepIndex];
  const requiresExerciseCheck = currentStep?.type === 'exercise';
  const currentExerciseId =
    currentStep?.type === 'exercise' ? currentStep.exercise.id : null;
  const exerciseSolved =
    currentExerciseId !== null && solvedExerciseIds.has(currentExerciseId);
  const canContinue = !requiresExerciseCheck || exerciseSolved;

  const handleNextStep = () => {
    setTheoryExpanded(false);
    if (stepIndex + 1 < totalSteps) {
      const nextStep = lesson.steps[stepIndex + 1];
      const nextExerciseId =
        nextStep.type === 'exercise' ? nextStep.exercise.id : null;
      setStepIndex((prev) => prev + 1);
      setSolvedExerciseIds((prev) => {
        const next = new Set(prev);
        if (nextExerciseId) next.delete(nextExerciseId);
        return next;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const totalMistakes = Object.values(exerciseMistakes).reduce((a, b) => a + b, 0);
      const result = completeLesson(lesson.id, totalMistakes);
      setFinishedStats(result);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    setTheoryExpanded(false);
    if (stepIndex > 0) {
      const previousStep = lesson.steps[stepIndex - 1];
      const previousExerciseId =
        previousStep.type === 'exercise' ? previousStep.exercise.id : null;
      setStepIndex((prev) => prev - 1);
      setSolvedExerciseIds((prev) => {
        const next = new Set(prev);
        if (previousExerciseId) next.delete(previousExerciseId);
        return next;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Tela de Celebração ao Concluir Lição
  if (finishedStats) {
    const currentGlobalIdx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
    const nextLesson = ALL_LESSONS[currentGlobalIdx + 1];
    const isLastLessonOfModule =
      moduleObj.lessons[moduleObj.lessons.length - 1]?.id === lesson.id;

    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 text-center shadow-md space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 to-sakura-500 text-white flex items-center justify-center mx-auto shadow-lg">
          <Trophy size={40} />
        </div>

        <div className="space-y-2">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            Lição Concluída!
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            素晴らしい！(Subarashii — Incrível!)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Você completou <strong>{lesson.title}</strong> com sucesso.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 p-4">
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase">
              Recompensa de Estudo
            </span>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              +{finishedStats.xpGained} XP
            </p>
          </div>

          <div className="rounded-2xl bg-sakura-50 dark:bg-slate-800 border border-sakura-200 dark:border-slate-700 p-4">
            <span className="text-xs font-bold text-sakura-700 dark:text-sakura-400 uppercase">
              Kanas da Lição
            </span>
            <p className="font-jp text-xl font-bold text-slate-900 dark:text-white mt-1">
              {lesson.unlockedKanaIds.map((id) => (KANA_BY_ID[id] ?? ADVANCED_KANA_BY_ID[id])?.char).join(' ') || 'Revisão prática'}
            </p>
          </div>
        </div>

        {lesson.exam && (() => {
          const examExercises = lesson.steps
            .filter((s) => s.type === 'exercise')
            .map((s) => (s.type === 'exercise' ? s.exercise : null))
            .filter((e): e is NonNullable<typeof e> => e !== null);
          const firstTry = examExercises.filter(
            (e) => (exerciseMistakes[e.id] ?? 0) === 0
          ).length;
          const sections = [...new Set(
            examExercises.map((e) => ('examSection' in e ? e.examSection : undefined)).filter(Boolean)
          )] as string[];
          const pct = examExercises.length
            ? Math.round((firstTry / examExercises.length) * 100)
            : 0;
          return (
            <div className="rounded-2xl bg-sakura-50 dark:bg-sakura-950/40 border border-sakura-200 dark:border-sakura-800 p-4 text-left space-y-2">
              <span className="text-xs font-bold text-sakura-700 dark:text-sakura-300 uppercase">
                {lesson.exam.title} — placar da primeira tentativa
              </span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {firstTry}/{examExercises.length} ({pct}%)
              </p>
              {sections.map((sec) => {
                const inSec = examExercises.filter(
                  (e) => 'examSection' in e && e.examSection === sec
                );
                const ok = inSec.filter((e) => (exerciseMistakes[e.id] ?? 0) === 0).length;
                return (
                  <p key={sec} className="text-sm text-slate-600 dark:text-slate-300">
                    {sec}: {ok}/{inSec.length}
                  </p>
                );
              })}
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tempo declarado: {lesson.exam.minutes} min. {lesson.exam.note}
              </p>
            </div>
          );
        })()}

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          {isLastLessonOfModule ? (
            <Link
              to={`/dialogo/${moduleObj.id}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sakura-600 hover:bg-sakura-700 text-white font-bold text-sm shadow-sm transition-all"
            >
              <MessageCircle size={18} />
              <span>
                Ir para o Mini-Diálogo • {moduleUnitLabel(moduleObj)} • Módulo{' '}
                {moduleObj.number}
              </span>
              <ArrowRight size={16} />
            </Link>
          ) : nextLesson ? (
            <button
              type="button"
              onClick={() => navigate(`/licao/${nextLesson.id}`)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sakura-600 hover:bg-sakura-700 text-white font-bold text-sm shadow-sm transition-all"
            >
              <span>Próxima Lição: {nextLesson.title}</span>
              <ArrowRight size={16} />
            </button>
          ) : null}

          <Link
            to={`/trilha/${moduleUnit(moduleObj)}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm transition-colors"
          >
            <span>Voltar para a Trilha</span>
          </Link>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round(((stepIndex + 1) / totalSteps) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Topo do Player */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/trilha/${moduleUnit(moduleObj)}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-sakura-600 dark:hover:text-sakura-400"
          >
            <ArrowLeft size={16} />
            <span>
              Trilha • {moduleUnitLabel(moduleObj)} • Módulo {moduleObj.number}
            </span>
          </Link>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Passo {stepIndex + 1} de {totalSteps}
          </span>
        </div>

        {/* Barra de Progresso da Lição */}
        <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-sakura-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Card do Passo Atual */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-8 shadow-sm space-y-6">
        {/* Cabeçalho do Passo */}
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sakura-600 dark:text-sakura-400 mb-1">
            {currentStep.type === 'theory' && (
              <>
                <BookOpen size={15} /> <span>Explicação Descomplicada</span>
              </>
            )}
            {currentStep.type === 'kana-intro' && (
              <>
                <Sparkles size={15} /> <span>Novas Letras & Mnemônicos</span>
              </>
            )}
            {currentStep.type === 'vocab-intro' && (
              <>
                <CheckCircle2 size={15} /> <span>Vocabulário Prático</span>
              </>
            )}
            {currentStep.type === 'exercise' && (
              <>
                <Lightbulb size={15} /> <span>Prática Interativa</span>
              </>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            {currentStep.title}
          </h1>
          {currentStep.type === 'theory' && currentStep.subtitle && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {currentStep.subtitle}
            </p>
          )}
        </div>

        {/* Conteúdo: Theory */}
        {currentStep.type === 'theory' && (
          <div className="space-y-4">
            {(theoryExpanded || currentStep.paragraphs.length <= 2
              ? currentStep.paragraphs
              : currentStep.paragraphs.slice(0, 2)
            ).map((p, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed"
              >
                {p}
              </p>
            ))}
            {!theoryExpanded && currentStep.paragraphs.length > 2 && (
              <button
                type="button"
                onClick={() => setTheoryExpanded(true)}
                className="text-sm font-bold text-sakura-600 dark:text-sakura-400 hover:underline"
              >
                Continuar lendo ({currentStep.paragraphs.length - 2}{' '}
                {currentStep.paragraphs.length - 2 === 1 ? 'parágrafo' : 'parágrafos'} a mais) ↓
              </button>
            )}

            {currentStep.tipBox && (
              <div className="rounded-2xl bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-4 flex items-start gap-3">
                <Lightbulb className="text-amber-500 shrink-0 mt-0.5" size={20} />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300">
                    {currentStep.tipBox.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
                    {currentStep.tipBox.text}
                  </p>
                </div>
              </div>
            )}

            {currentStep.examples && currentStep.examples.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Exemplos Falados (toque para ouvir):
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {currentStep.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 p-4 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <JapaneseText jp={ex.jp} romaji={ex.romaji} pt={ex.pt} size="md" />
                        {ex.literalPt && (
                          <p className="text-xs text-sakura-600 dark:text-sakura-400 mt-1">
                            🧱 Ordem literal: &ldquo;{ex.literalPt}&rdquo;
                          </p>
                        )}
                      </div>
                      <AudioButtons text={ex.jp} size="sm" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Conteúdo: Kana Intro */}
        {currentStep.type === 'kana-intro' && (
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {currentStep.introText}
            </p>
            <div className="grid grid-cols-1 gap-4">
              {currentStep.kanaIds.map((id) => {
                const k = KANA_BY_ID[id] ?? ADVANCED_KANA_BY_ID[id];
                if (!k) return null;
                return <KanaMnemonicCard key={k.id} kana={k} />;
              })}
            </div>
          </div>
        )}

        {/* Conteúdo: Vocab Intro */}
        {currentStep.type === 'vocab-intro' && (
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {currentStep.introText}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentStep.vocabIds.map((vid) => {
                const v = VOCAB_BY_ID[vid];
                if (!v) return null;
                return (
                  <div
                    key={v.id}
                    className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <JapaneseText jp={v.jp} romaji={v.romaji} pt={v.pt} size="lg" />
                      <AudioButtons text={v.jp} size="sm" />
                    </div>
                    {v.note && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-700/60 pt-2">
                        💡 {v.note}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Conteúdo: Exercícios */}
        {currentStep.type === 'exercise' && (
          <div>
            {(currentStep.exercise.type === 'multiple-choice' ||
              currentStep.exercise.type === 'audio-listen') && (
              <QuizExercise
                exerciseId={currentStep.exercise.id}
                mode={currentStep.exercise.type}
                prompt={currentStep.exercise.prompt}
                highlightJp={
                  currentStep.exercise.type === 'multiple-choice'
                    ? currentStep.exercise.highlightJp
                    : undefined
                }
                highlightRomaji={
                  currentStep.exercise.type === 'multiple-choice'
                    ? currentStep.exercise.highlightRomaji
                    : undefined
                }
                audioText={currentStep.exercise.audioText}
                readingSegments={
                  currentStep.exercise.type === 'multiple-choice'
                    ? currentStep.exercise.readingSegments
                    : undefined
                }
                readingTranslationPt={
                  currentStep.exercise.type === 'multiple-choice'
                    ? currentStep.exercise.readingTranslationPt
                    : undefined
                }
                timeLimitSec={currentStep.exercise.timeLimitSec}
                audioOnce={currentStep.exercise.audioOnce}
                examSection={currentStep.exercise.examSection}
                options={currentStep.exercise.options}
                explanation={currentStep.exercise.explanation}
                onSolved={(mistakes) => {
                  if (currentExerciseId) {
                    setSolvedExerciseIds((prev) => new Set(prev).add(currentExerciseId));
                    setExerciseMistakes((prev) => ({ ...prev, [currentExerciseId]: mistakes }));
                  }
                }}
              />
            )}


            {currentStep.exercise.type === 'typing' && (
              <TypingExercise
                exerciseId={currentStep.exercise.id}
                prompt={currentStep.exercise.prompt}
                promptJp={currentStep.exercise.promptJp}
                promptRomaji={currentStep.exercise.promptRomaji}
                acceptedAnswers={currentStep.exercise.acceptedAnswers}
                answerJp={currentStep.exercise.answerJp}
                answerRomaji={currentStep.exercise.answerRomaji}
                answerPt={currentStep.exercise.answerPt}
                hint={currentStep.exercise.hint}
                explanation={currentStep.exercise.explanation}
                onSolved={(mistakes) => {
                  if (currentExerciseId) {
                    setSolvedExerciseIds((prev) => new Set(prev).add(currentExerciseId));
                    setExerciseMistakes((prev) => ({ ...prev, [currentExerciseId]: mistakes }));
                  }
                }}
              />
            )}

            {currentStep.exercise.type === 'shadowing' && (
              <ShadowingExercise
                exerciseId={currentStep.exercise.id}
                prompt={currentStep.exercise.prompt}
                phraseJp={currentStep.exercise.phraseJp}
                phraseRomaji={currentStep.exercise.phraseRomaji}
                phrasePt={currentStep.exercise.phrasePt}
                explanation={currentStep.exercise.explanation}
                onSolved={(mistakes) => {
                  if (currentExerciseId) {
                    setSolvedExerciseIds((prev) => new Set(prev).add(currentExerciseId));
                    setExerciseMistakes((prev) => ({ ...prev, [currentExerciseId]: mistakes }));
                  }
                }}
              />
            )}

            {currentStep.exercise.type === 'block-builder' && (
              <BlockBuilderExercise
                exerciseId={currentStep.exercise.id}
                promptPt={currentStep.exercise.promptPt}
                contextTip={currentStep.exercise.contextTip}
                availableBlocks={currentStep.exercise.availableBlocks}
                correctOrderIds={currentStep.exercise.correctOrderIds}
                fullJp={currentStep.exercise.fullJp}
                fullRomaji={currentStep.exercise.fullRomaji}
                explanation={currentStep.exercise.explanation}
                onSolved={(mistakes) => {
                  if (currentExerciseId) {
                    setSolvedExerciseIds((prev) => new Set(prev).add(currentExerciseId));
                    setExerciseMistakes((prev) => ({ ...prev, [currentExerciseId]: mistakes }));
                  }
                }}
              />
            )}
          </div>
        )}
      </div>

      {/* Controles de Navegação Inferior da Lição */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handlePrevStep}
          disabled={stepIndex === 0}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Anterior</span>
        </button>

        <button
          type="button"
          onClick={handleNextStep}
          disabled={!canContinue}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sakura-600 hover:bg-sakura-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-bold shadow-sm transition-all active:scale-95"
        >
          <span>{stepIndex + 1 === totalSteps ? 'Concluir Lição' : 'Continuar'}</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};
