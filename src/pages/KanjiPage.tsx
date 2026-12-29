import React, { useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { KANJI_LIST, KanjiCharacter } from '../data/kanjiData';
import { AudioButtons } from '../components/AudioButtons';
import { ttsService } from '../services/ttsService';

const CATEGORIES: { key: KanjiCharacter['category'] | 'all'; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'numero', label: 'Números' },
  { key: 'tempo', label: 'Dias e tempo' },
  { key: 'natureza', label: 'Natureza' },
  { key: 'pessoa', label: 'Pessoa' },
  { key: 'lingua', label: 'Língua e livros' },
  { key: 'acao', label: 'Ações' },
  { key: 'lugar', label: 'Lugares' },
  { key: 'qualidade', label: 'Qualidades e posições' },
];

export const KanjiPage: React.FC = () => {
  const [category, setCategory] = useState<KanjiCharacter['category'] | 'all'>('all');
  const [selected, setSelected] = useState<KanjiCharacter | null>(null);

  const visible =
    category === 'all' ? KANJI_LIST : KANJI_LIST.filter((k) => k.category === category);

  const handleSelect = (kanji: KanjiCharacter) => {
    ttsService.speak(kanji.exampleWord.kana, 1.0);
    setSelected(kanji);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Primeiros Kanji
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Kanji são os caracteres de origem chinesa: cada um carrega um significado. Comece por
            estes {KANJI_LIST.length} — números, dias da semana, natureza e a dupla de 日本語 — que aparecem em todo
            lugar no Japão. Toque em um kanji para ouvir uma palavra de exemplo.
          </p>
        </div>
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
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Cada kanji costuma ter duas leituras: <strong>on'yomi</strong> (som de origem chinesa,
          usado em palavras compostas) e <strong>kun'yomi</strong> (som japonês, usado quando o
          kanji aparece sozinho ou com hiragana). Não decore as duas agora — reconheça o desenho e
          o significado primeiro.
        </p>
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
            </div>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-bold text-slate-700 dark:text-slate-200">On'yomi:</span>{' '}
                <span className="font-jp">{selected.onyomi}</span>
              </p>
              <p>
                <span className="font-bold text-slate-700 dark:text-slate-200">Kun'yomi:</span>{' '}
                <span className="font-jp">{selected.kunyomi}</span>
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-700 dark:text-slate-200">Exemplo:</span>
                <span className="font-jp text-lg font-bold">{selected.exampleWord.jp}</span>
                <span className="font-jp text-sm text-slate-500 dark:text-slate-400">
                  ({selected.exampleWord.kana})
                </span>
                <span className="text-sakura-600 dark:text-sakura-400 font-bold">
                  {selected.exampleWord.romaji}
                </span>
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
            <span className="font-jp text-5xl font-extrabold text-slate-900 dark:text-white">
              {kanji.char}
            </span>
            <span className="text-xs font-bold text-sakura-600 dark:text-sakura-400">
              {kanji.meaningPt}
            </span>
            <span className="font-jp text-xs text-slate-500 dark:text-slate-400">
              {kanji.exampleWord.jp} ({kanji.exampleWord.romaji})
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
