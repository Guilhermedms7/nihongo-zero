import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Layers,
  RotateCw,
  Sparkles,
  Target,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { ALL_KANA } from '../data/kanaData';
import { ADVANCED_KANA_LIST } from '../data/kanaAdvanced';
import { VOCABULARY_LIST } from '../data/vocabularyData';
import { AudioButtons } from '../components/AudioButtons';
import { isDue, isMastered, isNewCard } from '../lib/srs';
import { todayLocalISO } from '../lib/dates';
import { ReviewGrade } from '../types';

interface FlashcardItem {
  id: string;
  kind: 'kana' | 'vocab';
  frontJp: string;
  badge: string;
  romaji: string;
  meaningPt: string;
  hintOrMnemonic?: string;
}

const GRADE_BUTTONS: { grade: ReviewGrade; label: string; hint: string; className: string }[] = [
  {
    grade: 'again',
    label: 'Errei',
    hint: 'volta hoje',
    className: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  {
    grade: 'hard',
    label: 'Difícil',
    hint: 'intervalo curto',
    className: 'bg-amber-500 hover:bg-amber-600 text-white',
  },
  {
    grade: 'good',
    label: 'Bom',
    hint: 'ritmo normal',
    className: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  {
    grade: 'easy',
    label: 'Fácil',
    hint: 'espaça mais',
    className: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
];

export const FlashcardsPage: React.FC = () => {
  const { progress, recordFlashcardReview } = useProgress();
  const [filter, setFilter] = useState<'all' | 'kana' | 'vocab'>('all');
  const [useStarterPreview, setUseStarterPreview] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [practiceAll, setPracticeAll] = useState(false);
  const [queue, setQueue] = useState<string[]>([]);
  const [sessionDone, setSessionDone] = useState(0);
  const [lastXp, setLastXp] = useState<number | null>(null);

  const today = todayLocalISO();
  const hasUnlockedContent =
    progress.masteredKana.length > 0 || progress.unlockedVocab.length > 0;

  const allCards = useMemo<FlashcardItem[]>(() => {
    const kanaPool = [...ALL_KANA, ...ADVANCED_KANA_LIST];
    const kanaSource =
      hasUnlockedContent && !useStarterPreview
        ? kanaPool.filter((k) => progress.masteredKana.includes(k.char))
        : ALL_KANA.slice(0, 5);
    const vocabSource =
      hasUnlockedContent && !useStarterPreview
        ? VOCABULARY_LIST.filter((v) => progress.unlockedVocab.includes(v.id))
        : VOCABULARY_LIST.slice(0, 5);

    const kanaCards: FlashcardItem[] = kanaSource.map((k) => ({
      id: `fc-kana-${k.id}`,
      kind: 'kana',
      frontJp: k.char,
      badge: k.system === 'hiragana' ? 'Hiragana' : 'Katakana',
      romaji: k.romaji,
      meaningPt: `Som: ${k.soundPt}`,
      hintOrMnemonic: k.mnemonic,
    }));
    const vocabCards: FlashcardItem[] = vocabSource.map((v) => ({
      id: `fc-vocab-${v.id}`,
      kind: 'vocab',
      frontJp: v.jp,
      badge: 'Vocabulário',
      romaji: v.romaji,
      meaningPt: v.pt,
      hintOrMnemonic: v.note,
    }));

    if (filter === 'kana') return kanaCards;
    if (filter === 'vocab') return vocabCards;
    return [...kanaCards, ...vocabCards];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, useStarterPreview, progress.masteredKana, progress.unlockedVocab]);

  const stats = useMemo(() => {
    let due = 0;
    let fresh = 0;
    let mastered = 0;
    for (const card of allCards) {
      const state = progress.srsCards[card.id];
      if (isNewCard(state)) fresh += 1;
      else if (isDue(state, today)) due += 1;
      if (isMastered(state)) mastered += 1;
    }
    return { due, fresh, mastered, total: allCards.length };
  }, [allCards, progress.srsCards, today]);

  // Monta a fila da sessão: vencidos (mais antigos primeiro), depois novos.
  // No modo "praticar tudo", entram também os que ainda não venceram.
  useEffect(() => {
    const sorted = [...allCards].sort((a, b) => {
      const sa = progress.srsCards[a.id];
      const sb = progress.srsCards[b.id];
      const da = sa?.dueDate ?? '0000-00-00';
      const db = sb?.dueDate ?? '0000-00-00';
      return da.localeCompare(db);
    });
    const ids = sorted
      .filter((c) => practiceAll || isDue(progress.srsCards[c.id], today))
      .map((c) => c.id);
    setQueue(ids);
    setSessionDone(0);
    setFlipped(false);
    setLastXp(null);
    // A fila é montada ao trocar filtro/modo; revisões durante a sessão
    // não remontam a fila (senão o cartão atual sumiria no meio).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, useStarterPreview, practiceAll]);

  const reviewsTodayCount =
    progress.reviewsToday?.date === today ? progress.reviewsToday.count : 0;
  const goalPercent = Math.min(
    100,
    Math.round((reviewsTodayCount / Math.max(1, progress.dailyReviewGoal)) * 100)
  );

  if (!hasUnlockedContent && !useStarterPreview) {
    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center shadow-sm space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-sakura-100 dark:bg-sakura-950/60 text-sakura-600 dark:text-sakura-400 flex items-center justify-center mx-auto">
          <Layers size={30} />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Seu Caderno de Revisão está pronto para crescer!
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          À medida que você conclui as lições na Trilha, letras e palavras aparecem aqui como{' '}
          <strong>Flashcards com repetição espaçada</strong>: o app agenda cada cartão para o
          momento certo de revisar, antes de você esquecer.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/licao/m1-l1"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sakura-600 hover:bg-sakura-700 text-white font-bold text-sm shadow-sm"
          >
            <BookOpen size={17} />
            <span>Fazer a Lição 1 Agora</span>
          </Link>
          <button
            type="button"
            onClick={() => setUseStarterPreview(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-sm"
          >
            <Sparkles size={16} />
            <span>Experimentar com 10 Cartões Iniciais</span>
          </button>
        </div>
      </div>
    );
  }

  const currentId = queue[0];
  const card = allCards.find((c) => c.id === currentId);
  const cardState = card ? progress.srsCards[card.id] : undefined;

  const handleGrade = (grade: ReviewGrade) => {
    if (!card) return;
    const { xpGained } = recordFlashcardReview(card.id, grade);
    setLastXp(xpGained);
    setSessionDone((n) => n + 1);
    setFlipped(false);
    setQueue((prev) => {
      const [, ...rest] = prev;
      // "Errei" volta para o fim da fila de hoje.
      return grade === 'again' ? [...rest, card.id] : rest;
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Revisão Espaçada (Flashcards)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Tente lembrar antes de virar. Depois, seja sincero na avaliação — é ela que agenda
              a próxima revisão.
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/50">
            Revisões feitas: {progress.reviewedFlashcardsCount}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          {[
            { label: 'Vencidos hoje', value: stats.due },
            { label: 'Novos', value: stats.fresh },
            { label: 'Dominados', value: stats.mastered },
            { label: 'Total', value: stats.total },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 px-2 py-3"
            >
              <p className="text-lg font-extrabold text-slate-900 dark:text-white">{item.value}</p>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Target size={14} className="text-sakura-600 dark:text-sakura-400" />
              Meta de hoje: {reviewsTodayCount}/{progress.dailyReviewGoal} revisões
            </span>
            <span>{goalPercent}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${goalPercent}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-800">
            {[
              { key: 'all', label: 'Tudo' },
              { key: 'kana', label: 'Letras Kana' },
              { key: 'vocab', label: 'Palavras' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key as 'all' | 'kana' | 'vocab')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filter === tab.key
                    ? 'bg-white dark:bg-slate-900 text-sakura-600 dark:text-sakura-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={practiceAll}
              onChange={(e) => setPracticeAll(e.target.checked)}
              className="w-4 h-4 accent-sakura-600"
            />
            Praticar tudo (sem esperar vencer)
          </label>
        </div>
      </div>

      {!card ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
          <CheckCircle2 size={40} className="mx-auto text-emerald-500" />
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {sessionDone > 0 ? 'Revisão de hoje concluída!' : 'Nada vencido por aqui'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {sessionDone > 0
              ? `Você revisou ${sessionDone} ${sessionDone === 1 ? 'cartão' : 'cartões'} nesta sessão. Os próximos vencimentos já estão agendados.`
              : 'Todos os cartões estão agendados para os próximos dias. Volte amanhã ou pratique tudo agora.'}
          </p>
          {!practiceAll && stats.total > 0 && (
            <button
              type="button"
              onClick={() => setPracticeAll(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-sakura-600 hover:bg-sakura-700 text-white font-bold text-sm"
            >
              <CalendarClock size={16} />
              Praticar mesmo assim
            </button>
          )}
        </div>
      ) : (
        <>
          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="cursor-pointer select-none"
          >
            <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 hover:border-sakura-400 dark:hover:border-sakura-500 min-h-[300px] sm:min-h-[330px] p-6 sm:p-8 shadow-md flex flex-col justify-between transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sakura-50 dark:bg-slate-800 text-sakura-700 dark:text-rose-300 dark:border dark:border-slate-700">
                  {card.badge} • restam {queue.length} na fila
                  {isNewCard(cardState) ? ' • novo' : ''}
                </span>
                <AudioButtons text={card.frontJp} size="sm" />
              </div>

              {!flipped ? (
                <div className="my-auto py-8 text-center space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    FRENTE — Como se lê e o que significa?
                  </span>
                  <p className="font-jp text-5xl sm:text-6xl font-extrabold text-slate-900 dark:text-white">
                    {card.frontJp}
                  </p>
                </div>
              ) : (
                <div className="my-auto py-6 text-center space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    VERSO — Resposta
                  </span>
                  <p className="font-jp text-3xl font-bold text-slate-900 dark:text-white">
                    {card.frontJp}
                  </p>
                  <p className="text-xl font-extrabold text-sakura-600 dark:text-sakura-400">
                    {card.romaji}
                  </p>
                  <p className="text-base sm:text-lg font-semibold text-slate-800 dark:text-slate-100">
                    {card.meaningPt}
                  </p>
                  {card.hintOrMnemonic && (
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto pt-2">
                      💡 {card.hintOrMnemonic}
                    </p>
                  )}
                </div>
              )}

              <div className="text-center pt-3 border-t border-slate-100 dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <RotateCw size={13} />
                  <span>Clique no cartão para virar ({flipped ? 'ver frente' : 'ver resposta'})</span>
                </span>
              </div>
            </div>
          </div>

          {lastXp !== null && lastXp > 0 && (
            <p className="text-center text-sm font-bold text-emerald-600 dark:text-emerald-400">
              +{lastXp} XP pela revisão!
            </p>
          )}

          {flipped ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {GRADE_BUTTONS.map((btn) => (
                <button
                  key={btn.grade}
                  type="button"
                  onClick={() => handleGrade(btn.grade)}
                  className={`px-4 py-3.5 rounded-2xl font-bold text-sm shadow-sm transition-all active:scale-95 ${btn.className}`}
                >
                  {btn.label}
                  <span className="block text-[11px] font-semibold opacity-80">{btn.hint}</span>
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="w-full px-6 py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm shadow-sm transition-all active:scale-95"
            >
              Mostrar resposta
            </button>
          )}
        </>
      )}
    </div>
  );
};
