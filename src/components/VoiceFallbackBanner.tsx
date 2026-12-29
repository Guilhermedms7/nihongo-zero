import React, { useEffect, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { ttsService, TTSStatus } from '../services/ttsService';

/**
 * Aviso quando o aparelho não tem voz japonesa instalada.
 *
 * Nesse caso o áudio continua saindo: os sons embutidos (MP3) tocam
 * offline e os demais (kana avançado, kanji, módulos novos) são buscados
 * online na hora do clique. O banner só explica isso e ensina a instalar
 * a voz japonesa para tudo funcionar offline.
 */
export const VoiceFallbackBanner: React.FC = () => {
  const [status, setStatus] = useState<TTSStatus>(() => ttsService.getStatus());
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => ttsService.subscribe(setStatus), []);

  if (dismissed || !status.voicesLoaded || status.hasJapaneseVoice) {
    return null;
  }

  return (
    <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-900">
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-start gap-3">
        <Volume2 size={16} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="flex-1 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
          <strong>Sem voz japonesa neste aparelho.</strong> O áudio continua funcionando: os sons
          principais já estão embutidos no site e os demais são carregados da internet ao clicar.
          Para ouvir tudo offline, instale a voz japonesa — no Windows: Configurações → Hora e
          idioma → Fala → Adicionar vozes → Japonês; no Android: Configurações → Acessibilidade →
          Saída de texto para voz → instalar dados de voz em japonês.
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Fechar aviso de voz"
          className="p-1 rounded-lg text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900 shrink-0"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};
