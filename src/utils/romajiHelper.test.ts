import { describe, expect, it } from 'vitest';
import { shouldDisplayRomaji, tokenizeKana } from './romajiHelper';

describe('shouldDisplayRomaji (smart) sem teto estrutural', () => {
  it('tokeniza yoon e sokuon como sílabas', () => {
    expect(tokenizeKana('きょう')).toEqual(['きょ', 'う']);
    expect(tokenizeKana('がっこう')).toEqual(['が', 'っ', 'こ', 'う']);
  });

  it('yoon dominado oculta romaji da combinação', () => {
    expect(shouldDisplayRomaji('きょう', 'smart', ['きょ', 'う'])).toBe(false);
    expect(shouldDisplayRomaji('でんしゃ', 'smart', ['で', 'ん', 'しゃ'])).toBe(false);
  });

  it('padrão yoon + base dominada torna outras combinações legíveis', () => {
    expect(shouldDisplayRomaji('しょ', 'smart', ['きょ', 'し'])).toBe(false);
  });

  it('dakuten/handakuten como padrão com base dominada', () => {
    expect(shouldDisplayRomaji('がくせい', 'smart', ['が', 'く', 'せ', 'い'])).toBe(false);
    expect(shouldDisplayRomaji('ぎんこう', 'smart', ['が', 'き', 'ん', 'こ', 'う'])).toBe(false);
    expect(shouldDisplayRomaji('ぱん', 'smart', ['ぱ', 'ん'])).toBe(false);
    expect(shouldDisplayRomaji('ぴ', 'smart', ['ぱ', 'ひ'])).toBe(false);
  });

  it('sokuon não força romaji para sempre', () => {
    expect(shouldDisplayRomaji('がっこう', 'smart', ['が', 'こ', 'う'])).toBe(false);
    expect(shouldDisplayRomaji('きって', 'smart', ['き', 'て', 'が'])).toBe(false);
  });

  it('kana não dominado continua mostrando romaji', () => {
    expect(shouldDisplayRomaji('がっこう', 'smart', ['か'])).toBe(true);
    expect(shouldDisplayRomaji('きょう', 'smart', ['き'])).toBe(true);
  });
});
