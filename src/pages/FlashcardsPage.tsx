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
import { unlockedKanji } from '../lib/kanjiUnlock';
import { AudioButtons } from '../components/AudioButtons';
import {
  buildReviewQueue,
  DEFAULT_NEW_CARDS_PER_DAY,
  isDue,
  isMastered,
  isNewCard,
} from '../lib/srs';
import { todayLocalISO } from '../lib/dates';
import { ReviewGrade } from '../types';

interface FlashcardItem {
  id: string;
  kind: 'kana' | 'vocab' | 'kanji';
  /** Texto do áudio quando difere da frente (kanji: leitura em kana). */
  audioText?: string;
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
    className: 'bg-[var(--nz-accent-soft)] border border-[var(--nz-accent-border)] text-[var(--nz-accent-text)] hover:bg-[var(--nz-accent)] hover:text-white',
  },
  {
    grade: 'hard',
    label: 'Difícil',
    hint: 'intervalo curto',
    className: 'bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-300 hover:bg-amber-500/20',
  },
  {
    grade: 'good',
    label: 'Bom',
    hint: 'ritmo normal',
    className: 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/20',
  },
  {
    grade: 'easy',
    label: 'Fácil',
    hint: 'espaça mais',
    className: 'nz-inner nz-text-2 hover:border-sakura-500/40',
  },
];

export const FlashcardsPage: React.FC = () => {
  const { progress, recordFlashcardReview } = useProgress();
  const [filter, setFilter] = useState<'all' | 'kana' | 'vocab' | 'kanji'>('all');
  // Direção do cartão: reconhecimento (JP->PT), produção (PT->JP) ou mistura.
  const [directionMode, setDirectionMode] = useState<'jp-pt' | 'pt-jp' | 'mixed'>('mixed');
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

    // Kanji entra no SRS conforme os módulos apresentam (desbloqueio por
    // módulo): frente é o kanji, verso traz significado, leituras e exemplo.
    const kanjiSource =
      hasUnlockedContent && !useStarterPreview
        ? unlockedKanji(progress.completedLessons)
        : [];
    const kanjiCards: FlashcardItem[] = kanjiSource.map((k) => ({
      id: `fc-kanji-${k.id}`,
      kind: 'kanji',
      frontJp: k.char,
      audioText: k.exampleWord.kana,
      badge: `Kanji ${k.level.toUpperCase()}`,
      romaji: k.exampleWord.romaji,
      meaningPt: `${k.meaningPt} — ${k.exampleWord.jp} (${k.exampleWord.kana}): ${k.exampleWord.pt}`,
      hintOrMnemonic: k.mnemonic,
    }));

    if (filter === 'kana') return kanaCards;
    if (filter === 'vocab') return vocabCards;
    if (filter === 'kanji') return kanjiCards;
    return [...kanaCards, ...vocabCards, ...kanjiCards];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, useStarterPreview, progress.masteredKana, progress.unlockedVocab, progress.completedLessons]);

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

  const newCardsIntroducedToday =
    progress.newCardsToday?.date === today ? progress.newCardsToday.count : 0;
  // Teto de novos/dia respeitando a meta diária: nunca mais novos do que
  // a meta de revisões do aluno (e no máximo o padrão de 20).
  const newCardsLimit = Math.min(DEFAULT_NEW_CARDS_PER_DAY, progress.dailyReviewGoal);
  const newCardsAllowance = Math.max(0, newCardsLimit - newCardsIntroducedToday);

  // Monta a fila da sessão: vencidos (mais antigos primeiro), depois novos
  // até o teto diário. No modo "praticar tudo", entram todos.
  useEffect(() => {
    const ids = buildReviewQueue(
      allCards.map((c) => ({ id: c.id, state: progress.srsCards[c.id] })),
      today,
      { practiceAll, newCardsLimit, newCardsIntroducedToday }
    );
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
      <div className="max-w-2xl mx-auto nz-card p-8 text-center shadow-sm space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[var(--nz-accent-soft)] border border-[var(--nz-accent-border)] text-[var(--nz-accent-text)] flex items-center justify-center mx-auto">
          <Layers size={30} />
        </div>
        <h1 className="text-2xl font-extrabold ">
          Seu Caderno de Revisão está pronto para crescer!
        </h1>
        <p className="text-sm sm:text-base nz-text-2 leading-relaxed">
          À medida que você conclui as lições na Trilha, letras e palavras aparecem aqui como{' '}
          <strong>Flashcards com repetição espaçada</strong>: o app agenda cada cartão para o
          momento certo de revisar, antes de você esquecer.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/licao/m1-l1"
            className="nz-btn-primary px-6 py-3"
          >
            <BookOpen size={17} />
            <span>Fazer a Lição 1 Agora</span>
          </Link>
          <button
            type="button"
            onClick={() => setUseStarterPreview(true)}
            className="nz-btn-quiet px-5 py-3"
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
  // No modo misturado, alterna a direção a cada cartão da sessão
  // (estável enquanto o cartão está na tela; "Errei" volta na outra direção).
  const direction: 'jp-pt' | 'pt-jp' =
    directionMode === 'mixed' ? (sessionDone % 2 === 0 ? 'jp-pt' : 'pt-jp') : directionMode;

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
      <div className="nz-card p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold ">
              Revisão Espaçada (Flashcards)
            </h1>
            <p className="text-xs sm:text-sm nz-text-2">
              Tente lembrar antes de virar. Depois, seja sincero na avaliação — é ela que agenda
              a próxima revisão.
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 rounded-xl nz-inner nz-text-2">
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
              className="rounded-2xl bg-[var(--nz-inner)] border border-[var(--nz-border)] px-2 py-3"
            >
              <p className="text-lg font-extrabold ">{item.value}</p>
              <p className="text-[11px] font-semibold nz-text-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold nz-text-2">
            <span className="inline-flex items-center gap-1.5">
              <Target size={14} className="text-[var(--nz-accent-text)]" />
              Meta de hoje: {reviewsTodayCount}/{progress.dailyReviewGoal} revisões
            </span>
            <span>{goalPercent}%</span>
          </div>
          <div className="nz-progress">
            <div
              className="transition-all duration-500"
              style={{ width: `${goalPercent}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--nz-border)]">
          <div className="inline-flex rounded-xl p-1 nz-inner">
            {[
              { key: 'all', label: 'Tudo' },
              { key: 'kana', label: 'Letras Kana' },
              { key: 'vocab', label: 'Palavras' },
              { key: 'kanji', label: 'Kanji' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key as 'all' | 'kana' | 'vocab' | 'kanji')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filter === tab.key
                    ? 'bg-sakura-600 text-white shadow-sm'
                    : 'nz-text-2'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold nz-text-2 cursor-pointer">
            <input
              type="checkbox"
              checked={practiceAll}
              onChange={(e) => setPracticeAll(e.target.checked)}
              className="w-4 h-4 accent-[#e11d48]"
            />
            Praticar tudo (sem esperar vencer)
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex rounded-xl p-1 nz-inner"
            role="group"
            aria-label="Direção dos cartões"
          >
            {[
              { key: 'jp-pt', label: 'JP → PT' },
              { key: 'pt-jp', label: 'PT → JP' },
              { key: 'mixed', label: 'Misturado' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setDirectionMode(tab.key as 'jp-pt' | 'pt-jp' | 'mixed')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  directionMode === tab.key
                    ? 'bg-sakura-600 text-white shadow-sm'
                    : 'nz-text-2'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-semibold nz-text-2">
            Cartões novos hoje: {newCardsIntroducedToday}/{newCardsLimit}
            {newCardsAllowance === 0 && stats.fresh > 0
              ? ' (teto atingido — os demais entram nos próximos dias)'
              : ''}
          </span>
        </div>
      </div>

      {!card ? (
        <div className="nz-card p-8 text-center space-y-4">
          <CheckCircle2 size={40} className="mx-auto text-emerald-500" />
          <h2 className="text-xl font-extrabold ">
            {sessionDone > 0 ? 'Revisão de hoje concluída!' : 'Nada vencido por aqui'}
          </h2>
          <p className="text-sm nz-text-2">
            {sessionDone > 0
              ? `Você revisou ${sessionDone} ${sessionDone === 1 ? 'cartão' : 'cartões'} nesta sessão. Os próximos vencimentos já estão agendados.`
              : stats.fresh > 0 && newCardsAllowance === 0
                ? `Você já viu ${newCardsIntroducedToday} cartões novos hoje (teto de ${newCardsLimit}/dia). Os ${stats.fresh} restantes entram aos poucos nos próximos dias — assim eles não vencem todos de uma vez.`
                : 'Todos os cartões estão agendados para os próximos dias. Volte amanhã ou pratique tudo agora.'}
          </p>
          {!practiceAll && stats.total > 0 && (
            <button
              type="button"
              onClick={() => setPracticeAll(true)}
              className="nz-btn-primary px-5 py-3"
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
            <div className="nz-card hover:border-sakura-500/40 min-h-[300px] sm:min-h-[330px] p-6 sm:p-8 flex flex-col justify-between transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full nz-inner nz-text-2">
                  {card.badge} • restam {queue.length} na fila
                  {isNewCard(cardState) ? ' • novo' : ''}
                </span>
                {(direction === 'jp-pt' || flipped) && (
                  <AudioButtons text={card.audioText ?? card.frontJp} size="sm" />
                )}
              </div>

              {!flipped ? (
                direction === 'jp-pt' ? (
                  <div className="my-auto py-8 text-center space-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest nz-text-2">
                      FRENTE — Como se lê e o que significa?
                    </span>
                    <p className="font-jp text-5xl sm:text-6xl font-extrabold ">
                      {card.frontJp}
                    </p>
                  </div>
                ) : (
                  <div className="my-auto py-8 text-center space-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest nz-text-2">
                      FRENTE — Como se diz/escreve em japonês?
                    </span>
                    {card.kind === 'kana' ? (
                      <>
                        <p className="text-5xl sm:text-6xl font-extrabold ">
                          {card.romaji}
                        </p>
                        <p className="text-sm font-semibold nz-text-2">
                          {card.meaningPt}
                        </p>
                      </>
                    ) : (
                      <p className="text-3xl sm:text-4xl font-extrabold ">
                        {card.meaningPt}
                      </p>
                    )}
                  </div>
                )
              ) : (
                <div className="my-auto py-6 text-center space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    VERSO — Resposta
                  </span>
                  <p className="font-jp text-3xl font-bold ">
                    {card.frontJp}
                  </p>
                  {progress.romajiMode !== 'never' && (
                    <p className="text-xl font-extrabold text-[var(--nz-accent-text)]">
                      {card.romaji}
                    </p>
                  )}
                  <p className="text-base sm:text-lg font-semibold ">
                    {card.meaningPt}
                  </p>
                  {card.hintOrMnemonic && (
                    <p className="text-xs sm:text-sm nz-text-2 max-w-md mx-auto pt-2">
                      💡 {card.hintOrMnemonic}
                    </p>
                  )}
                </div>
              )}

              <div className="text-center pt-3 border-t border-[var(--nz-border)]">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold nz-text-2">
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
              className="nz-btn-primary w-full px-6 py-3.5"
            >
              Mostrar resposta
            </button>
          )}
        </>
      )}
    </div>
  );
};
