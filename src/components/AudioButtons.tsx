import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Snail } from 'lucide-react';
import { ttsService, SpeechSpeed } from '../services/ttsService';

interface AudioButtonsProps {
  text: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AudioButtons: React.FC<AudioButtonsProps> = ({
  text,
  size = 'md',
  className = '',
}) => {
  const [activeSpeed, setActiveSpeed] = useState<SpeechSpeed | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
  }, []);

  const handlePlay = (e: React.MouseEvent, speed: SpeechSpeed) => {
    e.stopPropagation();
    setActiveSpeed(speed);
    ttsService.speak(text, speed);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setActiveSpeed((prev) => (prev === speed ? null : prev));
    }, speed === 1.0 ? 900 : 1350);
  };

  const sizeClasses =
    size === 'sm'
      ? 'px-2.5 py-1 text-xs gap-1'
      : size === 'lg'
        ? 'px-4 py-2.5 text-sm gap-2 font-semibold'
        : 'px-3 py-1.5 text-xs gap-1.5 font-medium';

  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 18 : 15;

  return (
    <div
      className={`inline-flex items-center gap-2 ${className}`}
      onPointerEnter={() => ttsService.preloadAudio([text])}
      onFocus={() => ttsService.preloadAudio([text])}
    >
      <button
        type="button"
        onClick={(e) => handlePlay(e, 1.0)}
        title="Ouvir em velocidade normal (1.0x)"
        className={`inline-flex items-center rounded-xl border transition-all active:scale-95 ${sizeClasses} ${
          activeSpeed === 1.0
            ? 'bg-sakura-600 text-white border-sakura-600 shadow-sm'
            : 'bg-white dark:bg-[var(--nz-inner)] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[var(--nz-border)] hover:border-sakura-400 hover:text-sakura-600 dark:hover:text-sakura-400'
        }`}
      >
        <Volume2 size={iconSize} className={activeSpeed === 1.0 ? 'animate-pulse' : ''} />
        <span>1.0x</span>
      </button>

      <button
        type="button"
        onClick={(e) => handlePlay(e, 0.65)}
        title="Ouvir devagar para captar cada sílaba (0.65x)"
        className={`inline-flex items-center rounded-xl border transition-all active:scale-95 ${sizeClasses} ${
          activeSpeed === 0.65
            ? 'bg-sakura-600 text-white border-sakura-600 shadow-sm'
            : 'bg-white dark:bg-[var(--nz-inner)] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[var(--nz-border)] hover:border-sakura-400 hover:text-sakura-600 dark:hover:text-sakura-400'
        }`}
      >
        <Snail size={iconSize} className={activeSpeed === 0.65 ? 'animate-pulse' : ''} />
        <span>0.65x</span>
      </button>
    </div>
  );
};
