import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { shouldDisplayRomaji } from '../utils/romajiHelper';

interface JapaneseTextProps {
  jp: string;
  romaji: string;
  pt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  align?: 'left' | 'center';
  allowPeek?: boolean;
  className?: string;
}

export const JapaneseText: React.FC<JapaneseTextProps> = ({
  jp,
  romaji,
  pt,
  size = 'md',
  align = 'left',
  allowPeek = true,
  className = '',
}) => {
  const { progress } = useProgress();
  const [peeked, setPeeked] = useState(false);

  const showAuto = shouldDisplayRomaji(jp, progress.romajiMode, progress.masteredKana);
  const visibleRomaji = showAuto || peeked;

  const jpSizeClass =
    size === 'xl'
      ? 'text-3xl sm:text-4xl font-bold tracking-wide'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl font-bold tracking-wide'
        : size === 'sm'
          ? 'text-base font-semibold'
          : 'text-xl font-bold';

  const romajiSizeClass =
    size === 'xl' || size === 'lg' ? 'text-sm font-medium' : 'text-xs font-medium';

  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`inline-flex flex-col gap-0.5 ${alignClass} ${className}`}>
      <span className={`font-jp text-slate-900 dark:text-white leading-snug ${jpSizeClass}`}>
        {jp}
      </span>

      {visibleRomaji ? (
        <span className={`${romajiSizeClass} text-sakura-600 dark:text-sakura-400 tracking-wide`}>
          {romaji}
        </span>
      ) : allowPeek ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPeeked(true);
          }}
          className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline mt-0.5"
          title="Você já aprendeu os Kanas desta palavra! Clique se quiser conferir o Romaji."
        >
          <Eye size={12} />
          <span>ver romaji</span>
        </button>
      ) : null}

      {pt && (
        <span className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
          {pt}
        </span>
      )}
    </div>
  );
};
