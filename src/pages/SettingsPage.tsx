import React, { useRef, useState, useEffect } from 'react';
import {
  Download,
  Upload,
  Trash2,
  Volume2,
  Sun,
  Moon,
  Languages,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { ttsService, TTSStatus } from '../services/ttsService';
import { VoiceGuideModal } from '../components/VoiceGuideModal';
import { computeAchievements } from '../lib/achievements';

export const SettingsPage: React.FC = () => {
  const {
    progress,
    setRomajiMode,
    toggleTheme,
    exportBackupJson,
    importBackupJson,
    resetProgress,
    setDailyReviewGoal,
  } = useProgress();
  const achievements = computeAchievements(progress);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [ttsStatus, setTtsStatus] = useState<TTSStatus>(() => ttsService.getStatus());
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);

  useEffect(() => {
    return ttsService.subscribe(setTtsStatus);
  }, []);

  const handleDownloadBackup = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `nihongo-zero-backup-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedbackMsg({
      type: 'success',
      text: 'Backup em JSON exportado com sucesso! Guarde o arquivo em local seguro.',
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = importBackupJson(content);
      setFeedbackMsg({
        type: result.success ? 'success' : 'error',
        text: result.message,
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    resetProgress();
    setConfirmReset(false);
    setFeedbackMsg({
      type: 'success',
      text: 'Todo o progresso local foi reiniciado do zero.',
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Configurações & Backup
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
          Todo o seu progresso fica salvo no seu próprio navegador (100% privado e offline-friendly).
        </p>
      </div>

      {feedbackMsg && (
        <div
          className={`rounded-2xl p-4 border flex items-center gap-3 text-sm font-medium ${
            feedbackMsg.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}
        >
          {feedbackMsg.type === 'success' ? (
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
          ) : (
            <AlertTriangle size={18} className="text-rose-600 shrink-0" />
          )}
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* Preferências de Estudo e Visual */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Preferências de Leitura e Aparência
        </h2>

        {/* Modo de Romaji */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <Languages size={20} className="text-sakura-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Exibição de Romaji
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No modo inteligente (padrão), o Romaji some conforme você domina os kana — incluindo aspinhas, bolinha, combinações e o っ pequeno. No modo Nunca, nenhum Romaji automático aparece em exercícios, diálogos, flashcards e kanji (só ao clicar em &ldquo;ver romaji&rdquo; onde houver); os textos de teoria podem citar Romaji entre parênteses como parte da explicação.
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-800 shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setRomajiMode('always')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                progress.romajiMode === 'always'
                  ? 'bg-white dark:bg-slate-900 text-sakura-600 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Sempre
            </button>
            <button
              type="button"
              onClick={() => setRomajiMode('smart')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                progress.romajiMode === 'smart'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Inteligente
            </button>
            <button
              type="button"
              onClick={() => setRomajiMode('never')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                progress.romajiMode === 'never'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Nunca
            </button>
          </div>
        </div>

        {/* Tema Escuro / Claro */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            {progress.theme === 'dark' ? (
              <Moon size={20} className="text-sakura-400" />
            ) : (
              <Sun size={20} className="text-amber-500" />
            )}
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Tema da Interface</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Atual: {progress.theme === 'dark' ? 'Modo Escuro (Dark)' : 'Modo Claro (Light)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            Alternar Tema
          </button>
        </div>

        {/* Diagnóstico de Voz ja-JP */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <Volume2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Áudio Nativo Integrado (MP3)
                </p>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                  {ttsStatus.bundledAudioCount} Áudios Embutidos ✓
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Os sons principais já estão embutidos no projeto e tocam offline. Kana avançado, kanji e módulos mais novos usam a voz japonesa do aparelho — ou, sem ela, áudio carregado da internet ao clicar.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setIsVoiceModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <HelpCircle size={14} />
              <span>Guia de Dispositivos</span>
            </button>

            <button
              type="button"
              onClick={() => ttsService.speak('こんにちは！にほんごゼロへようこそ！', 1.0)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm active:scale-95"
            >
              Testar Áudio
            </button>
          </div>
        </div>
      </div>

      {/* Meta diária e conquistas */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Meta Diária de Revisões
          </h2>
          <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-800">
            {[5, 10, 20, 30].map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => setDailyReviewGoal(goal)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  progress.dailyReviewGoal === goal
                    ? 'bg-white dark:bg-slate-900 text-sakura-600 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {goal}/dia
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Conquistas ({unlockedCount}/{achievements.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {achievements.map((a) => (
              <div
                key={a.id}
                className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 ${
                  a.unlocked
                    ? 'border-amber-200 bg-amber-50/70 dark:border-amber-800/60 dark:bg-amber-950/30'
                    : 'border-slate-100 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40 opacity-70'
                }`}
              >
                <span className="text-2xl shrink-0" aria-hidden="true">
                  {a.emoji}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{a.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {a.description} • {Math.min(a.current, a.target)}/{a.target}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Exportar / Importar Backup JSON */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Backup do Progresso (Exportar / Importar JSON)
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Vai trocar de celular ou computador? Exporte seu arquivo <code>.json</code> e importe em qualquer dispositivo para manter suas lições, XP, ofensiva e Kanas dominados!
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white text-xs sm:text-sm font-bold shadow-sm"
          >
            <Download size={16} />
            <span>Exportar Backup (.json)</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold"
          >
            <Upload size={16} />
            <span>Importar Backup (.json)</span>
          </button>
        </div>
      </div>

      {/* Zona de Reinício */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-rose-200/70 dark:border-rose-900/50 p-6 shadow-sm space-y-3">
        <h2 className="text-base font-bold text-rose-700 dark:text-rose-400">
          Reiniciar Progresso
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Deseja recomeçar toda a trilha do zero? Recomendamos exportar um backup antes.
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 text-xs font-bold hover:bg-rose-50 dark:hover:bg-rose-950/40"
          >
            <Trash2 size={15} />
            <span>Zerar meu progresso</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
            >
              Confirmar: Apagar tudo e recomeçar
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>

      {/* Modal de Guia de Voz */}
      <VoiceGuideModal isOpen={isVoiceModalOpen} onClose={() => setIsVoiceModalOpen(false)} />
    </div>
  );
};
