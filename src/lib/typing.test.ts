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
    expect(isAcceptedAnswer('arigatō', ['arigato'])).toBe(true);
    expect(isAcceptedAnswer('si', ['し', 'shi'])).toBe(true);
    expect(isAcceptedAnswer('tizu', ['ちず', 'chizu'])).toBe(true);
    expect(isAcceptedAnswer('huzi', ['ふじ', 'fuji'])).toBe(true);
  });

  it('aceita hiragana no lugar de katakana e vice-versa', () => {
    expect(isAcceptedAnswer('こーひー', ['コーヒー', 'koohii'])).toBe(true);
    expect(isAcceptedAnswer('アリガトウ', accepted)).toBe(true);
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
