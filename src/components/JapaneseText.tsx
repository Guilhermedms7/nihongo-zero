import React, { useEffect, useState } from 'react';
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
  /** 'inverted' para balões coloridos (texto branco), ex.: histórico do diálogo. */
  tone?: 'default' | 'inverted';
}

export const JapaneseText: React.FC<JapaneseTextProps> = ({
  jp,
  romaji,
  pt,
  size = 'md',
  align = 'left',
  allowPeek = true,
  className = '',
  tone = 'default',
}) => {
  const { progress } = useProgress();
  const [peeked, setPeeked] = useState(false);

  // Novo texto (ex.: próxima fala do diálogo) nasce oculto de novo.
  useEffect(() => {
    setPeeked(false);
  }, [jp, romaji]);

  // 'never': nunca automático — só pelo clique em "ver romaji" (peek).
  const showAuto =
    progress.romajiMode !== 'never' &&
    shouldDisplayRomaji(jp, progress.romajiMode, progress.masteredKana);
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
      <span
        className={`font-jp leading-snug ${jpSizeClass} ${
          tone === 'inverted' ? 'text-white' : 'text-slate-900 dark:text-white'
        }`}
      >
        {jp}
      </span>

      {visibleRomaji ? (
        <span
          className={`${romajiSizeClass} tracking-wide ${
            tone === 'inverted' ? 'text-rose-100' : 'text-sakura-600 dark:text-sakura-400'
          }`}
        >
          {romaji}
        </span>
      ) : allowPeek ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPeeked(true);
          }}
          className={`inline-flex items-center gap-1 text-[11px] hover:underline mt-0.5 ${
            tone === 'inverted'
              ? 'text-rose-100'
              : 'text-emerald-600 dark:text-emerald-400'
          }`}
          title={
            progress.romajiMode === 'never'
              ? 'Romaji oculto pelo modo Nunca. Clique para conferir só desta vez.'
              : 'Você já aprendeu os Kanas desta palavra! Clique se quiser conferir o Romaji.'
          }
        >
          <Eye size={12} />
          <span>ver romaji</span>
        </button>
      ) : null}

      {pt && (
        <span
          className={`text-sm mt-0.5 ${
            tone === 'inverted'
              ? 'text-white/90 pt-1 border-t border-white/20'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {pt}
        </span>
      )}
    </div>
  );
};
