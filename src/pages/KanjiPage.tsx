import React, { useEffect, useState } from 'react';
import { Check, Volume2, X } from 'lucide-react';
import { KANJI_LIST, KanjiCharacter } from '../data/kanjiData';
import { AudioButtons } from '../components/AudioButtons';
import { ttsService } from '../services/ttsService';
import { useProgress } from '../context/ProgressContext';
import { kanjiUnlockLabel, unlockedKanji } from '../lib/kanjiUnlock';

const CATEGORIES: { key: KanjiCharacter['category'] | 'all'; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'numero', label: 'Números' },
  { key: 'tempo', label: 'Dias e tempo' },
  { key: 'natureza', label: 'Natureza' },
  { key: 'pessoa', label: 'Pessoa' },
  { key: 'lingua', label: 'Língua e livros' },
  { key: 'acao', label: 'Ações' },
  { key: 'lugar', label: 'Lugares' },
  { key: 'qualidade', label: 'Qualidades' },
  { key: 'posicao', label: 'Posições e direções' },
];

type LevelFilter = 'all' | KanjiCharacter['level'];

const N5_COUNT = KANJI_LIST.filter((k) => k.level === 'n5').length;
const N4_COUNT = KANJI_LIST.filter((k) => k.level === 'n4').length;
const EXTRA_COUNT = KANJI_LIST.filter((k) => k.level === 'extra').length;

const LEVELS: { key: LevelFilter; label: string }[] = [
  { key: 'all', label: `Todos (${KANJI_LIST.length})` },
  { key: 'n5', label: `N5 (${N5_COUNT})` },
  ...(N4_COUNT > 0 ? [{ key: 'n4' as LevelFilter, label: `N4 (${N4_COUNT})` }] : []),
  ...(EXTRA_COUNT > 0 ? [{ key: 'extra' as LevelFilter, label: `Extras (${EXTRA_COUNT})` }] : []),
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface QuizQuestion {
  kanji: KanjiCharacter;
  /** Leituras em kana embaralhadas, incluindo a correta. */
  options: string[];
}

/**
 * Monta uma pergunta de reconhecimento: uma palavra de exemplo em kanji e
 * quatro leituras em kana. Os distratores vêm preferencialmente da mesma
 * categoria (leituras "parecidas" no tema) e nunca repetem a leitura certa.
 */
function makeQuestion(pool: KanjiCharacter[], excludeId?: string): QuizQuestion {
  const candidates = pool.length > 1 ? pool.filter((k) => k.id !== excludeId) : pool;
  const kanji = candidates[Math.floor(Math.random() * candidates.length)];
  const correct = kanji.exampleWord.kana;
  const seen = new Set([correct]);
  const distractors: string[] = [];
  const sameCategory = shuffle(KANJI_LIST.filter((k) => k.category === kanji.category));
  const others = shuffle(KANJI_LIST.filter((k) => k.category !== kanji.category));
  for (const other of [...sameCategory, ...others]) {
    if (distractors.length >= 3) break;
    if (seen.has(other.exampleWord.kana)) continue;
    seen.add(other.exampleWord.kana);
    distractors.push(other.exampleWord.kana);
  }
  return { kanji, options: shuffle([correct, ...distractors]) };
}

const LevelBadge: React.FC<{ level: KanjiCharacter['level']; className?: string }> = ({
  level,
  className = '',
}) => (
  <span
    className={`text-[10px] leading-none px-1.5 py-1 rounded-full font-extrabold uppercase tracking-wide ${
      level === 'n5'
        ? 'bg-sakura-100 text-sakura-700 dark:bg-sakura-900 dark:text-sakura-300'
        : level === 'n4'
          ? 'bg-sakura-100 text-sakura-700 dark:bg-sakura-900 dark:text-sakura-300'
          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
    } ${className}`}
    title={
      level === 'n5'
        ? 'Da lista padrão do JLPT N5'
        : level === 'n4'
          ? 'Da lista padrão do JLPT N4'
          : 'Extra útil, fora das listas do N5 e do N4'
    }
  >
    {level === 'n5' ? 'N5' : level === 'n4' ? 'N4' : 'Extra'}
  </span>
);

export const KanjiPage: React.FC = () => {
  const { progress } = useProgress();
  const hideRomaji = progress.romajiMode === 'never';
  const stripRomaji = (reading: string) => hideRomaji ? reading.replace(/\s*\([^)]*\)/g, '') : reading;
  const [category, setCategory] = useState<KanjiCharacter['category'] | 'all'>('all');
  const [level, setLevel] = useState<LevelFilter>('all');
  const [selected, setSelected] = useState<KanjiCharacter | null>(null);

  const visible = KANJI_LIST.filter(
    (k) =>
      (category === 'all' || k.category === category) && (level === 'all' || k.level === level)
  );

  // O quiz pratica o filtro atual; se ele tiver kanji de menos para montar
  // perguntas (ex.: Extras + Números), volta para a lista inteira.
  const unlockedIds = new Set(unlockedKanji(progress.completedLessons).map((k) => k.id));
  const visibleUnlocked = visible.filter((k) => unlockedIds.has(k.id));
  // O quiz só cobra kanji já apresentados (desbloqueados pelo módulo).
  const quizPool = visibleUnlocked.length >= 4 ? visibleUnlocked : visible.length >= 4 ? visible : KANJI_LIST;
  const quizUsesFilter = quizPool === visible && visible.length < KANJI_LIST.length;

  const [quiz, setQuiz] = useState<QuizQuestion>(() => makeQuestion(KANJI_LIST));
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, answered: 0 });

  useEffect(() => {
    const pool = KANJI_LIST.filter(
      (k) =>
        (category === 'all' || k.category === category) && (level === 'all' || k.level === level)
    );
    setQuiz(makeQuestion(pool.length >= 4 ? pool : KANJI_LIST));
    setPicked(null);
  }, [category, level]);

  const handleSelect = (kanji: KanjiCharacter) => {
    ttsService.speak(kanji.exampleWord.kana, 1.0);
    setSelected(kanji);
  };

  const handleAnswer = (option: string) => {
    if (picked !== null) return;
    setPicked(option);
    setScore((s) => ({
      correct: s.correct + (option === quiz.kanji.exampleWord.kana ? 1 : 0),
      answered: s.answered + 1,
    }));
    ttsService.speak(quiz.kanji.exampleWord.kana, 1.0);
  };

  const handleNextQuestion = () => {
    setQuiz(makeQuestion(quizPool, quiz.kanji.id));
    setPicked(null);
  };

  const quizCorrect = picked !== null && picked === quiz.kanji.exampleWord.kana;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {N4_COUNT > 0 ? 'Kanji N5 e N4' : 'Kanji do N5'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Kanji são os caracteres de origem chinesa: cada um carrega um significado. Aqui são{' '}
            {KANJI_LIST.length} no total — os {N5_COUNT} da lista padrão do JLPT N5 (selo{' '}
            <strong>N5</strong>) e {N4_COUNT} do JLPT N4 (selo <strong>N4</strong>): os cerca de
            300 kanji acumulados dos dois níveis (listas padrão; o JLPT não publica lista
            oficial). Cada kanji é apresentado num módulo da trilha — os com 🔒 ainda não foram
            apresentados; os desbloqueados entram também nos Flashcards (SRS). Toque em um kanji
            para ouvir uma palavra de exemplo, ou treine a leitura no quiz abaixo.
          </p>
        </div>
        <details className="rounded-2xl bg-amber-50/80 dark:bg-slate-800/70 border border-amber-200/80 dark:border-slate-700 p-4">
          <summary className="text-sm font-bold text-slate-900 dark:text-white cursor-pointer">
            ✍️ Ordem básica dos traços (para escrever à mão)
          </summary>
          <ul className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 space-y-1 list-disc pl-5">
            <li>De cima para baixo: 一 → 二 → 三 (o traço de cima vem primeiro).</li>
            <li>Da esquerda para a direita: 川, e o lado esquerdo antes do direito em 明.</li>
            <li>Horizontal antes de vertical quando se cruzam: 十 começa pelo traço deitado.</li>
            <li>Centro antes das laterais simétricas: 小 começa pelo traço do meio.</li>
            <li>Caixa: lados e topo antes do conteúdo, base por último: 日, 国.</li>
            <li>Traços que cortam o todo vêm por último: o vertical de 中 fecha o kanji.</li>
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            São as regras gerais que geram a ordem de quase todos os 297 kanji daqui.
            A ordem exata, traço a traço de cada kanji, é treino de escrita à mão —
            fora do que a prova cobra (o JLPT não tem prova de escrita) e registrado
            como limite honesto no mapa do N4.
          </p>
        </details>
        <div className="flex flex-wrap gap-2">
          <div className="inline-flex flex-wrap gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setCategory(cat.key);
                  setSelected(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                  category === cat.key
                    ? 'bg-sakura-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div
            className="inline-flex flex-wrap gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800"
            aria-label="Filtrar por nível"
          >
            {LEVELS.map((lvl) => (
              <button
                key={lvl.key}
                type="button"
                onClick={() => {
                  setLevel(lvl.key);
                  setSelected(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                  level === lvl.key
                    ? 'bg-slate-700 text-white shadow-sm dark:bg-slate-200 dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Cada kanji costuma ter duas leituras: <strong>on'yomi</strong> (som de origem chinesa,
          usado em palavras compostas) e <strong>kun'yomi</strong> (som japonês, usado quando o
          kanji aparece sozinho ou com hiragana). Não decore as duas agora — reconheça o desenho e
          o significado primeiro.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Quiz de reconhecimento
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Como se lê esta palavra?
              {quizUsesFilter
                ? ' Perguntas do filtro atual.'
                : ' Perguntas de todos os kanji — troque o filtro para praticar um tema.'}
            </p>
          </div>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Acertos: {score.correct}/{score.answered}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-jp text-5xl sm:text-6xl font-extrabold text-slate-900 dark:text-white">
              {quiz.kanji.exampleWord.jp}
            </span>
            <LevelBadge level={quiz.kanji.level} />
          </div>
          <div className="grid grid-cols-2 gap-2 flex-1">
            {quiz.options.map((option) => {
              const isCorrect = option === quiz.kanji.exampleWord.kana;
              const isPicked = option === picked;
              const stateClass =
                picked === null
                  ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sakura-300 dark:hover:border-slate-600'
                  : isCorrect
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    : isPicked
                      ? 'border-red-400 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 opacity-50';
              return (
                <button
                  key={option}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handleAnswer(option)}
                  className={`rounded-2xl px-4 py-3 border-2 font-jp text-lg font-bold text-slate-900 dark:text-white transition-all active:scale-95 disabled:active:scale-100 flex items-center justify-center gap-1.5 ${stateClass}`}
                >
                  {option}
                  {picked !== null && isCorrect && <Check size={16} aria-hidden />}
                  {picked !== null && isPicked && !isCorrect && <X size={16} aria-hidden />}
                </button>
              );
            })}
          </div>
        </div>

        <div aria-live="polite" className="min-h-10">
          {picked !== null && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 animate-fadeIn">
              <p
                className={`text-sm font-bold ${
                  quizCorrect
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {quizCorrect ? 'Isso! ' : 'Não foi dessa vez. '}
                <span className="font-jp">{quiz.kanji.exampleWord.jp}</span> lê-se{' '}
                <span className="font-jp">{quiz.kanji.exampleWord.kana}</span>
                {hideRomaji ? '' : ` (${quiz.kanji.exampleWord.romaji})`} — {quiz.kanji.exampleWord.pt}. O kanji{' '}
                <span className="font-jp">{quiz.kanji.char}</span> significa{' '}
                {quiz.kanji.meaningPt.toLowerCase()}.
              </p>
              <AudioButtons text={quiz.kanji.exampleWord.kana} size="sm" />
              <button
                type="button"
                onClick={handleNextQuestion}
                className="px-4 py-2 rounded-xl bg-sakura-600 text-white text-sm font-bold shadow-sm transition-all active:scale-95"
              >
                Próxima pergunta
              </button>
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div className="relative bg-white dark:bg-slate-900 rounded-3xl border-2 border-sakura-200 dark:border-sakura-900 p-6 shadow-md animate-fadeIn">
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Fechar detalhes do kanji"
            className="absolute top-3 right-3 z-10 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <X size={16} />
          </button>
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex sm:flex-col items-center gap-3 shrink-0">
              <span className="font-jp text-7xl font-extrabold text-slate-900 dark:text-white">
                {selected.char}
              </span>
              <span className="text-base font-extrabold text-sakura-600 dark:text-sakura-400">
                {selected.meaningPt}
              </span>
              <LevelBadge level={selected.level} />
            </div>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-bold text-slate-700 dark:text-slate-200">On'yomi:</span>{' '}
                <span className="font-jp">{stripRomaji(selected.onyomi)}</span>
              </p>
              <p>
                <span className="font-bold text-slate-700 dark:text-slate-200">Kun'yomi:</span>{' '}
                <span className="font-jp">{stripRomaji(selected.kunyomi)}</span>
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-700 dark:text-slate-200">Exemplo:</span>
                <span className="font-jp text-lg font-bold">{selected.exampleWord.jp}</span>
                <span className="font-jp text-sm text-slate-500 dark:text-slate-400">
                  ({selected.exampleWord.kana})
                </span>
                {!hideRomaji && (
                  <span className="text-sakura-600 dark:text-sakura-400 font-bold">
                    {selected.exampleWord.romaji}
                  </span>
                )}
                <span className="text-slate-600 dark:text-slate-300">
                  — {selected.exampleWord.pt}
                </span>
                <AudioButtons text={selected.exampleWord.kana} size="sm" />
              </div>
              <p className="text-slate-600 dark:text-slate-300">💡 {selected.mnemonic}</p>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-500 dark:text-slate-400">
        Mostrando {visible.length} {visible.length === 1 ? 'kanji' : 'kanji'}.
      </p>

      {visible.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 text-sm text-slate-600 dark:text-slate-300">
          Nenhum kanji{' '}
          {level === 'extra' ? 'extra' : level === 'n4' ? 'do N4' : 'do N5'} nesta categoria —
          troque o filtro de nível ou de categoria para ver mais.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {visible.map((kanji) => (
            <button
              key={kanji.id}
              type="button"
              onClick={() => handleSelect(kanji)}
              className={`relative rounded-2xl p-4 border-2 transition-all active:scale-95 flex flex-col items-center gap-1 ${
                selected?.id === kanji.id
                  ? 'border-sakura-500 bg-sakura-50/70 dark:bg-slate-800 ring-2 ring-sakura-400/30'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sakura-300 dark:hover:border-slate-600'
              }`}
            >
              <Volume2 size={13} className="absolute top-2 left-2 text-slate-300 dark:text-slate-600" />
              <LevelBadge level={kanji.level} className="absolute top-2 right-2" />
              <span className="font-jp text-5xl font-extrabold text-slate-900 dark:text-white">
                {kanji.char}
              </span>
              <span className="text-xs font-bold text-sakura-600 dark:text-sakura-400">
                {kanji.meaningPt}
              </span>
              <span className="font-jp text-xs text-slate-500 dark:text-slate-400">
                {kanji.exampleWord.jp}{hideRomaji ? '' : ` (${kanji.exampleWord.romaji})`}
              </span>
              <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                {unlockedIds.has(kanji.id)
                  ? `✓ no SRS · ${kanjiUnlockLabel(kanji)}`
                  : `🔒 ${kanjiUnlockLabel(kanji)}`}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
