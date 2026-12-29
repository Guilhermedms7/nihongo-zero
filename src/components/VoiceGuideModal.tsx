import React, { useState } from 'react';
import {
  X,
  Smartphone,
  Laptop,
  Apple,
  Volume2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { ttsService } from '../services/ttsService';

interface VoiceGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VoiceGuideModal: React.FC<VoiceGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'android' | 'ios' | 'windows'>('android');
  const [testingAudio, setTestingAudio] = useState(false);

  if (!isOpen) return null;

  const handleTestAudio = () => {
    setTestingAudio(true);
    ttsService.speak('こんにちは！にほんごゼロへようこそ！', 1.0);
    window.setTimeout(() => setTestingAudio(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Topo do Modal */}
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4 sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sakura-50 dark:bg-slate-800 text-sakura-600 dark:text-rose-400 flex items-center justify-center">
              <Volume2 size={20} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                Como Funciona a Voz em Cada Aparelho
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Celular (Android/iPhone) e Computador (Windows/Mac)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Card de Alívio: Já Funciona Direto! */}
          <div className="rounded-2xl bg-gradient-to-r from-emerald-500/10 via-sakura-500/10 to-sakura-500/10 border border-emerald-500/30 p-4 sm:p-5 flex items-start gap-3.5">
            <Sparkles className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" size={22} />
            <div className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              <p className="font-extrabold text-emerald-800 dark:text-emerald-300">
                ✨ Boa notícia: Você NÃO precisa instalar nada se não quiser!
              </p>
              <p className="leading-relaxed">
                O <strong>Nihongo Zero</strong> possui um sistema inteligente de fallback: se o seu computador não tiver a voz japonesa do Windows instalada, a aplicação utiliza <strong>streaming de áudio nativo do Google</strong> automaticamente. Todos os botões de áudio (1.0x e 0.65x) já funcionam perfeitamente!
              </p>
            </div>
          </div>

          {/* Abas por Sistema */}
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setActiveTab('android')}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'android'
                    ? 'bg-white dark:bg-slate-900 text-sakura-600 dark:text-sakura-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <Smartphone size={16} />
                <span>Android</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ios')}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'ios'
                    ? 'bg-white dark:bg-slate-900 text-sakura-600 dark:text-sakura-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <Apple size={16} />
                <span>iPhone / iPad</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('windows')}
                className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'windows'
                    ? 'bg-white dark:bg-slate-900 text-sakura-600 dark:text-sakura-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <Laptop size={16} />
                <span>Windows PC</span>
              </button>
            </div>

            {/* Conteúdo Aba Android */}
            {activeTab === 'android' && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3 bg-slate-50/60 dark:bg-slate-800/40">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <CheckCircle2 size={18} className="text-emerald-500" />
                  <span>No Celular Android já funciona de fábrica!</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Praticamente todos os celulares Android (Samsung, Xiaomi, Motorola, etc.) já possuem o <strong>Serviços de Voz do Google (Google Speech Services)</strong> integrado. Ao abrir o Nihongo Zero pelo Google Chrome no celular, o áudio em japonês toca automaticamente.
                </p>
                <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/60 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Se quiser conferir ou baixar o pacote offline de alta resolução no Android:
                  </p>
                  <ol className="list-decimal list-inside text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1.5 leading-relaxed">
                    <li>Abra as <strong>Configurações</strong> do celular.</li>
                    <li>Pesquise por <strong>Conversão de texto em voz (TTS)</strong>.</li>
                    <li>Toque no ícone de <strong>Engrenagem</strong> ao lado de <em>Mecanismo de conversão de texto em voz do Google</em>.</li>
                    <li>Toque em <strong>Instalar dados de voz</strong> &gt; <strong>Japonês</strong> (download leve de ~10 MB).</li>
                  </ol>
                </div>
              </div>
            )}

            {/* Conteúdo Aba iOS */}
            {activeTab === 'ios' && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3 bg-slate-50/60 dark:bg-slate-800/40">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <CheckCircle2 size={18} className="text-emerald-500" />
                  <span>No iPhone e iPad a voz da Siri já está pronta!</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  O sistema iOS da Apple já traz vozes nativas em japonês (como Kyoko e Otoya). No Safari e no Chrome do iPhone, as pronúncias tocam direto sem precisar baixar nada.
                </p>
                <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/60 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Como gerenciar as vozes no iOS:
                  </p>
                  <ol className="list-decimal list-inside text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1.5 leading-relaxed">
                    <li>Abra os <strong>Ajustes</strong> do iPhone/iPad.</li>
                    <li>Acesse <strong>Acessibilidade</strong> &gt; <strong>Conteúdo Falado</strong> &gt; <strong>Vozes</strong>.</li>
                    <li>Selecione <strong>Japonês</strong> para ver as vozes instaladas ou baixar versões adicionais da Siri.</li>
                  </ol>
                </div>
              </div>
            )}

            {/* Conteúdo Aba Windows */}
            {activeTab === 'windows' && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3 bg-slate-50/60 dark:bg-slate-800/40">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Por que o Windows precisa do pacote gratuito?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Quando o Windows é instalado em Português do Brasil, a Microsoft só instala a voz da &ldquo;Maria (pt-BR)&rdquo; por padrão para economizar espaço em disco. Para ter a voz oficial da Microsoft offline com zero latência:
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/60 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Passo a passo oficial no Windows 10 e 11 (1 minuto):
                  </p>
                  <ol className="list-decimal list-inside text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1.5 leading-relaxed">
                    <li>Pressione a tecla <strong>Windows</strong> e abra as <strong>Configurações</strong> (ou aperte <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-xs font-mono">Win + I</kbd>).</li>
                    <li>Vá em <strong>Hora e Idioma</strong> &gt; <strong>Fala</strong> (Speech).</li>
                    <li>Em <em>Gerenciar vozes</em>, clique em <strong>Adicionar vozes</strong>.</li>
                    <li>Marque <strong>Japonês (Japão)</strong> e clique em <strong>Adicionar</strong>.</li>
                    <li>Aguarde o download automático da Microsoft. Depois basta atualizar esta página!</li>
                  </ol>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Rodapé com Teste de Som e Fechar */}
        <div className="p-4 sm:p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex flex-wrap items-center justify-between gap-3 rounded-b-3xl">
          <button
            type="button"
            onClick={handleTestAudio}
            disabled={testingAudio}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-all active:scale-95 shadow-sm"
          >
            <Volume2 size={16} className={testingAudio ? 'animate-bounce' : ''} />
            <span>{testingAudio ? 'Reproduzindo...' : 'Testar Áudio em Japonês'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
          >
            Entendi, fechar
          </button>
        </div>
      </div>
    </div>
  );
};
