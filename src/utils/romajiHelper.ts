import { RomajiMode } from '../types';

const IGNORED_CHARS = new Set([
  ' ', '　', '。', '、', '？', '?', '！', '!', '・', '「', '」', '〜', '~', '.', ',', '-',
  'ー',
]);
const SMALL_Y = new Set(['ゃ', 'ゅ', 'ょ', 'ャ', 'ュ', 'ョ']);
const SMALL_VOWELS = new Set(['ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ァ', 'ィ', 'ゥ', 'ェ', 'ォ']);
const SOKUON = new Set(['っ', 'ッ']);
const DAKUTEN_BASE: Record<string, string> = {
  が: 'か', ぎ: 'き', ぐ: 'く', げ: 'け', ご: 'こ',
  ざ: 'さ', じ: 'し', ず: 'す', ぜ: 'せ', ぞ: 'そ',
  だ: 'た', ぢ: 'ち', づ: 'つ', で: 'て', ど: 'と',
  ば: 'は', び: 'ひ', ぶ: 'ふ', べ: 'へ', ぼ: 'ほ',
  ガ: 'カ', ギ: 'キ', グ: 'ク', ゲ: 'ケ', ゴ: 'コ',
  ザ: 'サ', ジ: 'シ', ズ: 'ス', ゼ: 'セ', ゾ: 'ソ',
  ダ: 'タ', ヂ: 'チ', ヅ: 'ツ', デ: 'テ', ド: 'ト',
  バ: 'ハ', ビ: 'ヒ', ブ: 'フ', ベ: 'ヘ', ボ: 'ホ',
};
const HANDAKUTEN_BASE: Record<string, string> = {
  ぱ: 'は', ぴ: 'ひ', ぷ: 'ふ', ぺ: 'へ', ぽ: 'ほ',
  パ: 'ハ', ピ: 'ヒ', プ: 'フ', ペ: 'ヘ', ポ: 'ホ',
};

function isJapaneseKanaOrKanji(char: string): boolean {
  const code = char.charCodeAt(0);
  return (
    (code >= 0x3040 && code <= 0x309f) ||
    (code >= 0x30a0 && code <= 0x30ff) ||
    (code >= 0x4e00 && code <= 0x9faf)
  );
}

/** Divide em sílabas gráficas: きょう -> [きょ, う]; がっこう -> [が, っ, こ, う]. */
export function tokenizeKana(text: string): string[] {
  const chars = Array.from(text).filter(
    (ch) => !IGNORED_CHARS.has(ch) && isJapaneseKanaOrKanji(ch)
  );
  const tokens: string[] = [];
  for (const ch of chars) {
    if ((SMALL_Y.has(ch) || SMALL_VOWELS.has(ch)) && tokens.length > 0) {
      tokens[tokens.length - 1] += ch;
    } else {
      tokens.push(ch);
    }
  }
  return tokens;
}

interface Mastery {
  tokens: Set<string>;
  chars: Set<string>;
  knowsDakuten: boolean;
  knowsHandakuten: boolean;
  knowsYoon: boolean;
  knowsSokuon: boolean;
}

function buildMastery(masteredKana: string[]): Mastery {
  const tokens = new Set(masteredKana);
  const chars = new Set<string>();
  let knowsDakuten = false;
  let knowsHandakuten = false;
  let knowsYoon = false;
  let knowsSokuon = false;
  for (const token of masteredKana) {
    for (const ch of Array.from(token)) {
      chars.add(ch);
      if (ch in DAKUTEN_BASE) knowsDakuten = true;
      if (ch in HANDAKUTEN_BASE) knowsHandakuten = true;
      if (SOKUON.has(ch)) knowsSokuon = true;
    }
    if (Array.from(token).length > 1) knowsYoon = true;
  }
  return { tokens, chars, knowsDakuten, knowsHandakuten, knowsYoon, knowsSokuon };
}

function isTokenMastered(token: string, mastery: Mastery): boolean {
  if (mastery.tokens.has(token)) return true;
  const [base, modifier] = Array.from(token);
  if (SOKUON.has(base)) {
    // っ/ッ é padrão rítmico ensinado junto do kana avançado: dominar
    // qualquer item avançado (dakuten/yoon) torna o sokuon legível.
    return mastery.knowsSokuon || mastery.knowsDakuten || mastery.knowsYoon;
  }
  const baseMastered =
    mastery.chars.has(base) ||
    (base in DAKUTEN_BASE && mastery.knowsDakuten && mastery.chars.has(DAKUTEN_BASE[base])) ||
    (base in HANDAKUTEN_BASE &&
      mastery.knowsHandakuten &&
      mastery.chars.has(HANDAKUTEN_BASE[base]));
  if (!baseMastered) return false;
  if (!modifier) return true;
  return mastery.knowsYoon || mastery.chars.has(modifier);
}

/**
 * 'always': sempre mostra. 'never': nunca automático.
 * 'smart': esconde quando todas as sílabas já são legíveis, incluindo
 * dakuten/handakuten, yoon (きゃ) e sokuon (っ) como padrões domináveis.
 */
export function shouldDisplayRomaji(
  jpText: string,
  mode: RomajiMode,
  masteredKana: string[]
): boolean {
  if (mode === 'always') return true;
  if (mode === 'never') return false;
  const tokens = tokenizeKana(jpText);
  if (tokens.length === 0) return true;
  const mastery = buildMastery(masteredKana);
  return !tokens.every((token) => isTokenMastered(token, mastery));
}
