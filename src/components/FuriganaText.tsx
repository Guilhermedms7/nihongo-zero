import React, { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { FuriganaSegment } from '../types';

/**
 * Texto em kanji misto como o japonês real escreve. O furigana nasce
 * OCULTO (leitura de verdade primeiro) e aparece só se o aluno clicar
 * em "mostrar furigana" — apoio revelável, não muleta permanente.
 */
export const FuriganaText: React.FC<{
  segments: FuriganaSegment[];
  className?: string;
}> = ({ segments, className = '' }) => {
  const [show, setShow] = useState(false);
  const key = segments.map((s) => s.base).join('');
  useEffect(() => {
    setShow(false);
  }, [key]);

  return (
    <div className={className}>
      <p className="font-jp text-lg sm:text-xl leading-loose text-slate-900 dark:text-white">
        {segments.map((seg, i) =>
          seg.reading && show ? (
            <ruby key={i}>
              {seg.base}
              <rt className="text-[0.55em] text-sakura-600 dark:text-sakura-400">
                {seg.reading}
              </rt>
            </ruby>
          ) : (
            <span key={i}>{seg.base}</span>
          )
        )}
      </p>
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline mt-1"
      >
        {show ? <EyeOff size={12} /> : <Eye size={12} />}
        <span>{show ? 'ocultar furigana' : 'mostrar furigana'}</span>
      </button>
    </div>
  );
};
