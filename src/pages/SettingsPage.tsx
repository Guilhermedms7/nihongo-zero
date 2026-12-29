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
        <h1 className="text-2xl sm:text-3xl font-extrabold ">
          Configurações & Backup
        </h1>
        <p className="text-xs sm:text-sm nz-text-2 mt-1">
          Todo o seu progresso fica salvo no seu próprio navegador (100% privado e offline-friendly).
        </p>
      </div>

      {feedbackMsg && (
        <div
          className={`rounded-2xl p-4 border flex items-center gap-3 text-sm font-medium ${
            feedbackMsg.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-300'
              : 'bg-[var(--nz-accent-soft)] border-[var(--nz-accent-border)] text-[var(--nz-accent-text)]'
          }`}
        >
          {feedbackMsg.type === 'success' ? (
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
          ) : (
            <AlertTriangle size={18} className="text-[var(--nz-accent-text)] shrink-0" />
          )}
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* Preferências de Estudo e Visual */}
      <div className="nz-card p-6 shadow-sm space-y-5">
        <h2 className="text-base font-bold ">
          Preferências de Leitura e Aparência
        </h2>

        {/* Modo de Romaji */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[var(--nz-border)]">
          <div className="flex items-start gap-3">
            <Languages size={20} className="text-[var(--nz-accent-text)] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold ">
                Exibição de Romaji
              </p>
              <p className="text-xs nz-text-2">
                No modo inteligente (padrão), o Romaji some conforme você domina os kana — incluindo aspinhas, bolinha, combinações e o っ pequeno. No modo Nunca, nenhum Romaji automático aparece em exercícios, diálogos, flashcards e kanji (só ao clicar em &ldquo;ver romaji&rdquo; onde houver); os textos de teoria podem citar Romaji entre parênteses como parte da explicação.
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl p-1 nz-inner shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setRomajiMode('always')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                progress.romajiMode === 'always'
                  ? 'bg-sakura-600 text-white shadow-sm'
                  : 'nz-text-2'
              }`}
            >
              Sempre
            </button>
            <button
              type="button"
              onClick={() => setRomajiMode('smart')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                progress.romajiMode === 'smart'
                  ? 'bg-sakura-600 text-white shadow-sm'
                  : 'nz-text-2'
              }`}
            >
              Inteligente
            </button>
            <button
              type="button"
              onClick={() => setRomajiMode('never')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                progress.romajiMode === 'never'
                  ? 'bg-sakura-600 text-white shadow-sm'
                  : 'nz-text-2'
              }`}
            >
              Nunca
            </button>
          </div>
        </div>

        {/* Tema Escuro / Claro */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--nz-border)]">
          <div className="flex items-center gap-3">
            {progress.theme === 'dark' ? (
              <Moon size={20} className="text-[var(--nz-accent-text)]" />
            ) : (
              <Sun size={20} className="text-amber-500" />
            )}
            <div>
              <p className="text-sm font-bold ">Tema da Interface</p>
              <p className="text-xs nz-text-2">
                Atual: {progress.theme === 'dark' ? 'Modo Escuro (Dark)' : 'Modo Claro (Light)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl nz-inner text-xs font-bold hover:border-sakura-500/40"
          >
            Alternar Tema
          </button>
        </div>

        {/* Diagnóstico de Voz ja-JP */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[var(--nz-border)]">
          <div className="flex items-start gap-3">
            <Volume2 size={20} className="text-[var(--nz-accent-text)] shrink-0 mt-0.5" />
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold ">
                  Áudio Nativo Integrado (MP3)
                </p>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300">
                  {ttsStatus.bundledAudioCount} Áudios Embutidos ✓
                </span>
              </div>
              <p className="text-xs nz-text-2 mt-0.5">
                Os sons principais já estão embutidos no projeto e tocam offline. Kana avançado, kanji e módulos mais novos usam a voz japonesa do aparelho — ou, sem ela, áudio carregado da internet ao clicar.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setIsVoiceModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--nz-border)] nz-text-2 text-xs font-bold hover:border-sakura-500/40 transition-colors"
            >
              <HelpCircle size={14} />
              <span>Guia de Dispositivos</span>
            </button>

            <button
              type="button"
              onClick={() => ttsService.speak('こんにちは！にほんごゼロへようこそ！', 1.0)}
              className="nz-btn-primary px-4 py-2 text-xs"
            >
              Testar Áudio
            </button>
          </div>
        </div>
      </div>

      {/* Meta diária e conquistas */}
      <div className="nz-card p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold ">
            Meta Diária de Revisões
          </h2>
          <div className="inline-flex rounded-xl p-1 nz-inner">
            {[5, 10, 20, 30].map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => setDailyReviewGoal(goal)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  progress.dailyReviewGoal === goal
                    ? 'bg-sakura-600 text-white shadow-sm'
                    : 'nz-text-2'
                }`}
              >
                {goal}/dia
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-[var(--nz-border)] space-y-3">
          <h2 className="text-base font-bold ">
            Conquistas ({unlockedCount}/{achievements.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {achievements.map((a) => (
              <div
                key={a.id}
                className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 ${
                  a.unlocked
                    ? 'border-amber-500/30 bg-amber-500/10'
                    : 'border-[var(--nz-border)] bg-[var(--nz-inner)] opacity-70'
                }`}
              >
                <span className="text-2xl shrink-0" aria-hidden="true">
                  {a.emoji}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold ">{a.title}</p>
                  <p className="text-xs nz-text-2">
                    {a.description} • {Math.min(a.current, a.target)}/{a.target}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Exportar / Importar Backup JSON */}
      <div className="nz-card p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold ">
          Backup do Progresso (Exportar / Importar JSON)
        </h2>
        <p className="text-xs sm:text-sm nz-text-2">
          Vai trocar de celular ou computador? Exporte seu arquivo <code>.json</code> e importe em qualquer dispositivo para manter suas lições, XP, ofensiva e Kanas dominados!
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="nz-btn-primary px-4 py-2.5 text-xs sm:text-sm"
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
            className="nz-btn-quiet px-4 py-2.5 text-xs sm:text-sm"
          >
            <Upload size={16} />
            <span>Importar Backup (.json)</span>
          </button>
        </div>
      </div>

      {/* Zona de Reinício */}
      <div className="nz-card p-6 space-y-3" style={{ borderColor: 'var(--nz-accent-border)' }}>
        <h2 className="text-base font-bold text-[var(--nz-accent-text)]">
          Reiniciar Progresso
        </h2>
        <p className="text-xs sm:text-sm nz-text-2">
          Deseja recomeçar toda a trilha do zero? Recomendamos exportar um backup antes.
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--nz-accent-border)] text-[var(--nz-accent-text)] text-xs font-bold hover:bg-[var(--nz-accent-soft)]"
          >
            <Trash2 size={15} />
            <span>Zerar meu progresso</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="nz-btn-primary px-4 py-2 text-xs"
            >
              Confirmar: Apagar tudo e recomeçar
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-xl nz-inner nz-text-2 text-xs font-bold"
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
