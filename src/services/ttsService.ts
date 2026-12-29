import { AUDIO_MANIFEST } from '../data/audioManifest';

export type SpeechSpeed = 1.0 | 0.65;

export interface TTSStatus {
  supported: boolean;
  hasJapaneseVoice: boolean;
  voiceName: string | null;
  bundledAudioCount: number;
}

class TTSService {
  private japaneseVoice: SpeechSynthesisVoice | null = null;
  private currentAudio: HTMLAudioElement | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private requestId = 0;
  private listeners: Set<(status: TTSStatus) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.loadVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        this.loadVoices();
      };
    }
  }

  private loadVoices(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;

    const jaVoices = voices.filter(
      (v) =>
        v.lang.toLowerCase().startsWith('ja') ||
        v.name.toLowerCase().includes('japanese') ||
        v.name.toLowerCase().includes('日本語')
    );

    this.japaneseVoice = jaVoices[0] || null;
    this.notifyListeners();
  }

  public getStatus(): TTSStatus {
    const supported = typeof window !== 'undefined';
    return {
      supported,
      hasJapaneseVoice: Boolean(this.japaneseVoice),
      voiceName: this.japaneseVoice?.name ?? 'Pacote de Áudio Nativo Integrado (MP3)',
      bundledAudioCount: Object.keys(AUDIO_MANIFEST).length,
    };
  }

  public subscribe(listener: (status: TTSStatus) => void): () => void {
    this.listeners.add(listener);
    listener(this.getStatus());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners(): void {
    const status = this.getStatus();
    this.listeners.forEach((fn) => fn(status));
  }

  /**
   * Reproduz o áudio do texto em japonês.
   * 1. Prioriza o arquivo MP3 nativo pré-gerado e embutido no projeto (zero latência, 100% offline e sem restrições de rede).
   * 2. Caso o texto não esteja no manifesto, faz fallback para a Web Speech API do navegador.
   */
  public speak(text: string, rate: SpeechSpeed = 1.0): boolean {
    if (typeof window === 'undefined') return false;

    const cleanText = text.trim();
    if (!cleanText) return false;

    this.stop();
    void this.playSequence([cleanText], rate);
    return true;
  }

  public playSequence(texts: string[], rate: SpeechSpeed = 1.0): boolean {
    if (typeof window === 'undefined') return false;

    const cleanTexts = texts.map((text) => text.trim()).filter(Boolean);
    if (cleanTexts.length === 0) return false;

    this.stop();
    const requestId = ++this.requestId;
    void this.runSequence(cleanTexts, rate, requestId);
    return true;
  }

  private async runSequence(
    texts: string[],
    rate: SpeechSpeed,
    requestId: number
  ): Promise<void> {
    for (const text of texts) {
      if (requestId !== this.requestId) return;
      await this.playOne(text, rate, requestId);
    }
  }

  private playOne(
    cleanText: string,
    rate: SpeechSpeed,
    requestId: number
  ): Promise<void> {
    const localAudioPath = AUDIO_MANIFEST[cleanText];
    if (localAudioPath) {
      try {
        const audio = new Audio(localAudioPath);
        audio.playbackRate = rate;
        this.currentAudio = audio;

        return new Promise((resolve) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            if (this.currentAudio === audio) this.currentAudio = null;
            resolve();
          };

          audio.addEventListener('ended', finish, { once: true });
          audio.addEventListener('pause', finish, { once: true });
          audio.addEventListener('error', () => {
            if (settled) return;
            settled = true;
            if (this.currentAudio === audio) this.currentAudio = null;
            console.warn('Falha no playback de áudio local, tentando SpeechSynthesis');
            void this.playSpeechSynthesis(cleanText, rate, requestId).finally(resolve);
          }, { once: true });

          const playPromise = audio.play();
          if (playPromise !== undefined) {
            playPromise.catch((err) => {
              if (settled) return;
              if (requestId !== this.requestId || this.currentAudio !== audio) {
                finish();
                return;
              }
              settled = true;
              this.currentAudio = null;
              console.warn('Falha no playback de áudio local, tentando SpeechSynthesis:', err);
              void this.playSpeechSynthesis(cleanText, rate, requestId).finally(resolve);
            });
          }
        });
      } catch (err) {
        console.warn('Erro ao instanciar Audio:', err);
      }
    }

    return this.playSpeechSynthesis(cleanText, rate, requestId);
  }

  private playSpeechSynthesis(
    cleanText: string,
    rate: SpeechSpeed,
    requestId: number
  ): Promise<void> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = 'ja-JP';
        utterance.rate = rate;
        utterance.pitch = 1.0;
        if (this.japaneseVoice) utterance.voice = this.japaneseVoice;

        this.currentUtterance = utterance;
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          if (this.currentUtterance === utterance) this.currentUtterance = null;
          resolve();
        };
        utterance.onend = finish;
        utterance.onerror = finish;

        if (requestId !== this.requestId) {
          finish();
          return;
        }
        window.speechSynthesis.speak(utterance);
      } catch {
        resolve();
      }
    });
  }

  public stop(): void {
    this.requestId += 1;
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // Ignora
      }
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignora
      }
    }
    this.currentUtterance = null;
  }
}

export const ttsService = new TTSService();
