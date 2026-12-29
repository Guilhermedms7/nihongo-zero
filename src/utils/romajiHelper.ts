import { RomajiMode } from '../types';

const IGNORED_CHARS = new Set([
  ' ',
  '　',
  '。',
  '、',
  '？',
  '?',
  '！',
  '!',
  '・',
  '「',
  '」',
  '〜',
  '~',
  '.',
  ',',
  '-',
  'ー', // Traço de prolongamento do Katakana é tratado junto das letras da palavra
]);

function isJapaneseKanaOrKanji(char: string): boolean {
  const code = char.charCodeAt(0);
  // Hiragana (3040-309F), Katakana (30A0-30FF), Kanji comuns (4E00-9FAF)
  return (
    (code >= 0x3040 && code <= 0x309f) ||
    (code >= 0x30a0 && code <= 0x30ff) ||
    (code >= 0x4e00 && code <= 0x9faf)
  );
}

/**
 * Determina se o Romaji deve aparecer automaticamente para um trecho em japonês.
 * - 'always': Sempre mostra o Romaji.
 * - 'smart': Esconde o Romaji caso TODOS os Kanas presentes na palavra/frase já tenham sido aprendidos pelo aluno!
 *   Se houver qualquer Kana ainda não dominado (ou Kanji), exibe o Romaji para apoiar o iniciante.
 */
export function shouldDisplayRomaji(
  jpText: string,
  mode: RomajiMode,
  masteredKana: string[]
): boolean {
  if (mode === 'always') return true;
  if (mode === 'never') return false;

  const masteredSet = new Set(masteredKana);
  const relevantChars = Array.from(jpText).filter(
    (ch) => !IGNORED_CHARS.has(ch) && isJapaneseKanaOrKanji(ch)
  );

  if (relevantChars.length === 0) return true;

  const allMastered = relevantChars.every((ch) => masteredSet.has(ch));
  return !allMastered;
}
