import { afterEach, describe, expect, it, vi } from 'vitest';

/**
 * Regressão do bug "clico no kanji/kana avançado e não sai som":
 * sem voz japonesa instalada, texto fora do manifesto de MP3 precisa cair
 * no áudio online, não no TTS local silencioso.
 */

class FakeAudio {
  static instances: FakeAudio[] = [];
  playbackRate = 1;
  currentTime = 0;
  constructor(public src: string) {
    FakeAudio.instances.push(this);
  }
  addEventListener() {}
  play() {
    return Promise.resolve();
  }
  pause() {}
}

function stubSpeechSynthesis(voices: { name: string; lang: string }[]) {
  const synth = {
    getVoices: () => voices,
    addEventListener: vi.fn(),
    cancel: vi.fn(),
    resume: vi.fn(),
    speak: vi.fn(),
  };
  Object.defineProperty(window, 'speechSynthesis', {
    value: synth,
    configurable: true,
  });
  return synth;
}

afterEach(() => {
  FakeAudio.instances = [];
  vi.resetModules();
  vi.unstubAllGlobals();
});

describe('ttsService sem voz japonesa', () => {
  it('kana avançado fora do manifesto usa áudio online, não TTS silencioso', async () => {
    vi.stubGlobal('Audio', FakeAudio);
    const synth = stubSpeechSynthesis([{ name: 'Microsoft Maria', lang: 'pt-BR' }]);

    const { ttsService } = await import('./ttsService');
    // Texto propositalmente fora do manifesto (o conteúdo da trilha já tem MP3 embutido)
    ttsService.speak('むらさきのくも', 1.0);
    // Espera condicionada (não sleep fixo): sob carga, 20 ms pode não bastar
    // para a cadeia assíncrona do speak() criar o Audio.
    await vi.waitFor(() => expect(FakeAudio.instances).toHaveLength(1));
    expect(FakeAudio.instances[0].src).toContain('translate_tts');
    expect(FakeAudio.instances[0].src).toContain(encodeURIComponent('むらさきのくも'));
    expect(synth.speak).not.toHaveBeenCalled();
  });

  it('leitura em kana de kanji fora do manifesto também usa áudio online', async () => {
    vi.stubGlobal('Audio', FakeAudio);
    stubSpeechSynthesis([]);

    const { ttsService } = await import('./ttsService');
    ttsService.speak('そらをとぶ', 1.0);
    await vi.waitFor(() =>
      expect(FakeAudio.instances[0]?.src).toContain(encodeURIComponent('そらをとぶ'))
    );
  });

  it('texto do manifesto continua usando o MP3 embutido', async () => {
    vi.stubGlobal('Audio', FakeAudio);
    stubSpeechSynthesis([]);

    const { ttsService } = await import('./ttsService');
    ttsService.speak('みず', 1.0);
    await vi.waitFor(() =>
      expect(FakeAudio.instances[0]?.src).toMatch(/^\/audio\/[a-f0-9]+\.mp3$/)
    );
  });
});
