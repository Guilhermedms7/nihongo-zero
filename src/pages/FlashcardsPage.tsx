import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  RotateCw,
  ArrowRight,
  ArrowLeft,
  Shuffle,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { ALL_KANA } from '../data/kanaData';
import { VOCABULARY_LIST } from '../data/vocabularyData';
import { AudioButtons } from '../components/AudioButtons';

interface FlashcardItem {
  id: string;
  kind: 'kana' | 'vocab';
  frontJp: string;
  badge: string;
  romaji: string;
  meaningPt: string;
  hintOrMnemonic?: string;
}

export const FlashcardsPage: React.FC = () => {
  const { progress, recordFlashcardReview } = useProgress();
  const [filter, setFilter] = useState<'all' | 'kana' | 'vocab'>('all');
  const [useStarterPreview, setUseStarterPreview] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const deck = useMemo<FlashcardItem[]>(() => {
    const hasLearnedAnything =
      progress.masteredKana.length > 0 || progress.unlockedVocab.length > 0;

    const kanaSource =
      hasLearnedAnything && !useStarterPreview
        ? ALL_KANA.filter((k) => progress.masteredKana.includes(k.char))
        : ALL_KANA.slice(0, 5); // 5 vogais iniciais caso queira testar antes da Lição 1

    const vocabSource =
      hasLearnedAnything && !useStarterPreview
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

    let combined: FlashcardItem[] = [];
    if (filter === 'kana') combined = kanaCards;
    else if (filter === 'vocab') combined = vocabCards;
    else combined = [...kanaCards, ...vocabCards];

    if (shuffleSeed > 0 && combined.length > 1) {
      const copy = [...combined];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (i * 17 + shuffleSeed * 31) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    return combined;
  }, [
    progress.masteredKana,
    progress.unlockedVocab,
    filter,
    useStarterPreview,
    shuffleSeed,
  ]);

  const hasUnlockedContent =
    progress.masteredKana.length > 0 || progress.unlockedVocab.length > 0;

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
          À medida que você conclui as lições na Trilha, todas as letras e palavras aprendidas aparecem automaticamente aqui como <strong>Flashcards Frente/Verso</strong>.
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

  const safeIndex = deck.length > 0 ? currentIndex % deck.length : 0;
  const card = deck[safeIndex];

  const handleNext = (countReview: boolean) => {
    if (countReview) {
      recordFlashcardReview();
    }
    setFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, deck.length));
  };

  const handlePrev = () => {
    setFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % Math.max(1, deck.length));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Cabeçalho e Filtros */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Caderno de Revisão (Flashcards)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Tente lembrar a leitura e o significado antes de virar o cartão!
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/50">
            Revisões feitas: {progress.reviewedFlashcardsCount}
          </span>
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
                onClick={() => {
                  setFilter(tab.key as 'all' | 'kana' | 'vocab');
                  setCurrentIndex(0);
                  setFlipped(false);
                }}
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

          <button
            type="button"
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setCurrentIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            <Shuffle size={14} />
            <span>Embaralhar ({deck.length})</span>
          </button>
        </div>
      </div>

      {!card ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center">
          <p className="text-sm text-slate-500">
            Nenhum item nesta categoria ainda. Experimente selecionar &ldquo;Tudo&rdquo;!
          </p>
        </div>
      ) : (
        <>
          {/* Cartão Frente / Verso Interativo */}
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
              {/* Topo do Cartão */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sakura-50 dark:bg-slate-800 text-sakura-700 dark:text-rose-300 dark:border dark:border-slate-700">
                  {card.badge} • {safeIndex + 1}/{deck.length}
                </span>
                <AudioButtons text={card.frontJp} size="sm" />
              </div>

              {/* Centro do Cartão: Frente vs Verso */}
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

              {/* Rodapé do Cartão */}
              <div className="text-center pt-3 border-t border-slate-100 dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <RotateCw size={13} />
                  <span>Clique no cartão para virar ({flipped ? 'ver frente' : 'ver resposta'})</span>
                </span>
              </div>
            </div>
          </div>

          {/* Botões de Controle do Baralho */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              <ArrowLeft size={16} />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={() => handleNext(true)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-all active:scale-95"
            >
              <span>Lembrei! Próximo (+2 XP)</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
