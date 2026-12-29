import { describe, expect, it } from 'vitest';
import { isAcceptedAnswer, normalizeAnswer } from './typing';

describe('isAcceptedAnswer', () => {
  const accepted = ['ありがとう', 'arigatou'];

  it('aceita kana e romaji', () => {
    expect(isAcceptedAnswer('ありがとう', accepted)).toBe(true);
    expect(isAcceptedAnswer('arigatou', accepted)).toBe(true);
  });

  it('tolera maiúsculas, espaços e pontuação', () => {
    expect(isAcceptedAnswer('  ARIGATOU ', accepted)).toBe(true);
    expect(isAcceptedAnswer('ari gatou', accepted)).toBe(true);
    expect(isAcceptedAnswer('ありがとう。', accepted)).toBe(true);
  });

  it('tolera macron e variantes de IME', () => {
    expect(isAcceptedAnswer('arigatō', ['arigatou'])).toBe(true);
    expect(isAcceptedAnswer('arigatō', accepted)).toBe(true); // macron = vogal longa
    expect(isAcceptedAnswer('si', ['し', 'shi'])).toBe(true);
    expect(isAcceptedAnswer('tizu', ['ちず', 'chizu'])).toBe(true);
    expect(isAcceptedAnswer('huzi', ['ふじ', 'fuji'])).toBe(true);
  });

  it('aceita hiragana no lugar de katakana e vice-versa', () => {
    expect(isAcceptedAnswer('こーひー', ['コーヒー', 'koohii'])).toBe(true);
    expect(isAcceptedAnswer('アリガトウ', accepted)).toBe(true);
  });

  it('aceita partículas como digitadas no IME e variantes ortográficas', () => {
    expect(isAcceptedAnswer('nihongo wo benkyou shimasu', ['nihongo o benkyou shimasu'])).toBe(true);
    expect(isAcceptedAnswer('ashita ha ame desu', ['ashita wa ame desu'])).toBe(true);
    expect(isAcceptedAnswer('gakkou he ikimasu', ['gakkou e ikimasu'])).toBe(true);
    expect(isAcceptedAnswer('shimbun wo yomimasu', ['shinbun o yomimasu'])).toBe(true);
    expect(isAcceptedAnswer('hana ga suki desu', ['hana ga suki desu'])).toBe(true);
  });

  it('potencial aceita が e を', () => {
    expect(isAcceptedAnswer('nihongo wo hanasemasu', ['nihongo ga hanasemasu'])).toBe(true);
    expect(isAcceptedAnswer('にほんごを はなせます', ['にほんごがはなせます'])).toBe(true);
  });

  it('rejeita vogal longa errada, palavra errada e vazio', () => {
    expect(isAcceptedAnswer('arigato', accepted)).toBe(false);
    expect(isAcceptedAnswer('sayounara', accepted)).toBe(false);
    expect(isAcceptedAnswer('   ', accepted)).toBe(false);
    expect(isAcceptedAnswer('', accepted)).toBe(false);
  });

  it('normalizeAnswer remove ruído sem apagar o conteúdo', () => {
    expect(normalizeAnswer(' Watashi wa ')).toBe('watasiwa') // forma canônica IME (shi->si);
    expect(normalizeAnswer('わたしは')).toBe('わたしは');
  });
});
