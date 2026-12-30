// O manifesto de áudio (milhares de entradas) é carregado sob demanda,
// fora do bundle inicial: ele só é necessário no primeiro clique de áudio
// (ou quando alguém assina o status). Ver docs no PR de code-splitting.
type AudioManifest = Record<string, string>;
let manifestCache: AudioManifest | null = null;
let manifestPromise: Promise<AudioManifest> | null = null;

function loadManifest(): Promise<AudioManifest> {
  if (manifestCache) return Promise.resolve(manifestCache);
  if (!manifestPromise) {
    manifestPromise = import('../data/audioManifest')
      .then((mod) => {
        manifestCache = mod.AUDIO_MANIFEST;
        return manifestCache;
      })
      .catch(() => {
        // Sem manifesto (ex.: chunk falhou), o fallback online/TTS cobre.
        manifestPromise = null;
        return {};
      });
  }
  return manifestPromise;
}

export type SpeechSpeed = 1.0 | 0.65;

export interface TTSStatus {
  supported: boolean;
  hasJapaneseVoice: boolean;
  voicesLoaded: boolean;
  voiceName: string | null;
  bundledAudioCount: number;
}

class TTSService {
  private japaneseVoice: SpeechSynthesisVoice | null = null;
  private voicesLoaded = false;
  private currentAudio: HTMLAudioElement | null = null;
  // Elementos reaproveitados por URL: sem isto, cada clique criava um
  // Audio novo e pagava o download do MP3 de novo (delay perceptível no
  // celular, sobretudo nos kana tocados em sequência).
  private audioCache = new Map<string, HTMLAudioElement>();
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private requestId = 0;
  private listeners: Set<(status: TTSStatus) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.loadVoices();
      // addEventListener (não onvoiceschanged) para não sobrescrever
      // handlers de outros códigos que usem a Web Speech API.
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        this.loadVoices();
      });
      // Alguns navegadores nunca disparam voiceschanged; depois de um
      // respiro, considera a lista definitiva para fins de aviso na UI.
      window.setTimeout(() => {
        this.loadVoices();
        if (!this.voicesLoaded) {
          this.voicesLoaded = true;
          this.notifyListeners();
        }
      }, 1500);
    }
  }

  private loadVoices(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    this.voicesLoaded = true;

    // Nomes das vozes japonesas do Windows (Haruka, Ayumi, Ichiro) e do
    // Edge/Chrome (Nanami, Keita, Sayaka), para o caso de lang vir vazio.
    const jaVoiceNames = ['haruka', 'ayumi', 'ichiro', 'nanami', 'keita', 'sayaka'];
    const jaVoices = voices.filter(
      (v) =>
        v.lang.toLowerCase().startsWith('ja') ||
        v.name.toLowerCase().includes('japanese') ||
        v.name.toLowerCase().includes('日本語') ||
        jaVoiceNames.some((name) => v.name.toLowerCase().includes(name))
    );

    this.japaneseVoice = jaVoices[0] || null;
    this.notifyListeners();
  }

  public getStatus(): TTSStatus {
    const supported = typeof window !== 'undefined';
    return {
      supported,
      hasJapaneseVoice: Boolean(this.japaneseVoice),
      voicesLoaded: this.voicesLoaded,
      voiceName: this.japaneseVoice?.name ?? 'Pacote de Áudio Nativo Integrado (MP3)',
      bundledAudioCount: manifestCache ? Object.keys(manifestCache).length : 0,
    };
  }

  public subscribe(listener: (status: TTSStatus) => void): () => void {
    this.listeners.add(listener);
    listener(this.getStatus());
    // Quem assina o status (banner/configurações) quer a contagem de
    // áudios embutidos: carrega o manifesto em segundo plano e avisa.
    if (!manifestCache) {
      void loadManifest().then(() => this.notifyListeners());
    }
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

  /**
   * Pré-carrega os MP3 embutidos dos textos (ex.: os kana da tabela) para
   * o clique tocar na hora. Textos fora do manifesto são ignorados — o
   * fallback online/TTS continua valendo na hora de falar.
   */
  public preloadAudio(texts: string[]): void {
    if (typeof window === 'undefined') return;
    const cleanTexts = texts.map((text) => text.trim()).filter(Boolean);
    if (cleanTexts.length === 0) return;
    void loadManifest().then((manifest) => {
      for (const text of cleanTexts) {
        const path = manifest[text];
        if (path) this.getAudioElement(path);
      }
    });
  }

  private getAudioElement(url: string): HTMLAudioElement {
    const cached = this.audioCache.get(url);
    if (cached) {
      // Renova a posição no cache (evicção dos menos recentes).
      this.audioCache.delete(url);
      this.audioCache.set(url, cached);
      return cached;
    }
    const audio = new Audio(url);
    audio.preload = 'auto';
    this.audioCache.set(url, audio);
    // Teto para não segurar milhares de elementos numa sessão longa.
    while (this.audioCache.size > 160) {
      const oldest = this.audioCache.keys().next().value as string;
      if (this.audioCache.get(oldest) === this.currentAudio) break;
      this.audioCache.delete(oldest);
    }
    return audio;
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

  /**
   * Cadeia de reprodução, da mais confiável para a última alternativa:
   * 1. MP3 embutido no projeto (manifesto) — offline, sempre funciona.
   * 2. Voz japonesa do aparelho (Web Speech API), se instalada.
   * 3. Áudio online da mesma fonte que gerou os MP3 embutidos — cobre
   *    kana avançado, kanji (leitura em kana) e módulos novos em aparelhos
   *    sem voz ja-JP, onde o TTS local ficaria em silêncio.
   * 4. TTS local mesmo sem voz japonesa (último recurso).
   */
  private async playOne(
    cleanText: string,
    rate: SpeechSpeed,
    requestId: number
  ): Promise<void> {
    const manifest = await loadManifest();
    if (requestId !== this.requestId) return;
    const localAudioPath = manifest[cleanText];
    if (localAudioPath) {
      return this.playAudioUrl(localAudioPath, rate, requestId, () =>
        this.playWithoutBundledAudio(cleanText, rate, requestId)
      );
    }
    return this.playWithoutBundledAudio(cleanText, rate, requestId);
  }

  private playWithoutBundledAudio(
    cleanText: string,
    rate: SpeechSpeed,
    requestId: number
  ): Promise<void> {
    if (!this.japaneseVoice) this.loadVoices();

    if (this.japaneseVoice) {
      return this.playSpeechSynthesis(cleanText, rate, requestId, () =>
        this.playOnlineAudio(cleanText, rate, requestId)
      );
    }
    return this.playOnlineAudio(cleanText, rate, requestId, () =>
      this.playSpeechSynthesis(cleanText, rate, requestId)
    );
  }

  private playOnlineAudio(
    cleanText: string,
    rate: SpeechSpeed,
    requestId: number,
    onFailure?: () => Promise<void>
  ): Promise<void> {
    const url =
      'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ja&q=' +
      encodeURIComponent(cleanText);
    return this.playAudioUrl(url, rate, requestId, onFailure);
  }

  private playAudioUrl(
    url: string,
    rate: SpeechSpeed,
    requestId: number,
    onFailure?: () => Promise<void>
  ): Promise<void> {
    let audio: HTMLAudioElement;
    try {
      audio = this.getAudioElement(url);
    } catch (err) {
      console.warn('Erro ao instanciar Audio:', err);
      return onFailure ? onFailure() : Promise.resolve();
    }
    audio.playbackRate = rate;
    try {
      audio.currentTime = 0;
    } catch {
      // Elemento ainda sem metadados: o play() começa do início mesmo assim.
    }
    this.currentAudio = audio;

    return new Promise((resolve) => {
      let settled = false;
      const cleanup = () => {
        audio.removeEventListener('ended', finish);
        audio.removeEventListener('pause', finish);
        audio.removeEventListener('error', fail);
      };
      const finish = () => {
        if (settled) return;
        settled = true;
        cleanup();
        if (this.currentAudio === audio) this.currentAudio = null;
        resolve();
      };
      const fail = () => {
        if (settled) return;
        settled = true;
        cleanup();
        if (this.currentAudio === audio) this.currentAudio = null;
        if (requestId !== this.requestId) {
          resolve();
          return;
        }
        if (onFailure) {
          void onFailure().finally(resolve);
        } else {
          resolve();
        }
      };

      audio.addEventListener('ended', finish);
      audio.addEventListener('pause', finish);
      audio.addEventListener('error', fail);

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          if (requestId !== this.requestId || this.currentAudio !== audio) {
            finish();
            return;
          }
          console.warn('Falha no playback de áudio, tentando alternativa:', err);
          fail();
        });
      }
    });
  }

  private playSpeechSynthesis(
    cleanText: string,
    rate: SpeechSpeed,
    requestId: number,
    onFailure?: () => Promise<void>
  ): Promise<void> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return onFailure ? onFailure() : Promise.resolve();
    }

    // getVoices() costuma vir vazio na primeira chamada e só popular
    // depois; tenta de novo na hora de falar para não perder a voz ja-JP.
    if (!this.japaneseVoice) this.loadVoices();

    return new Promise((resolve) => {
      try {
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
        const fail = () => {
          if (settled) return;
          settled = true;
          if (this.currentUtterance === utterance) this.currentUtterance = null;
          if (onFailure && requestId === this.requestId) {
            void onFailure().finally(resolve);
          } else {
            resolve();
          }
        };
        utterance.onend = finish;
        utterance.onerror = (event) => {
          // 'interrupted'/'canceled' = clique novo cancelou esta fala;
          // não é falha de voz, não dispara o fallback.
          if (event.error === 'interrupted' || event.error === 'canceled') {
            finish();
          } else {
            fail();
          }
        };

        if (requestId !== this.requestId) {
          finish();
          return;
        }
        // cancel() + speak() no mesmo tick faz o Chrome engolir a fala
        // (silêncio) em cliques repetidos; um respiro curto resolve.
        window.speechSynthesis.cancel();
        window.setTimeout(() => {
          if (requestId !== this.requestId) {
            finish();
            return;
          }
          window.speechSynthesis.resume();
          window.speechSynthesis.speak(utterance);
        }, 50);
      } catch {
        if (onFailure) {
          void onFailure().finally(resolve);
        } else {
          resolve();
        }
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
