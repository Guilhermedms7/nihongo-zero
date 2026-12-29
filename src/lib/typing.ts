/**
 * Correção tolerante do exercício de digitação (produção).
 *
 * O aluno pode responder em kana ou romaji. A comparação ignora:
 * - maiúsculas/minúsculas, espaços, hífens e pontuação final (。、.!?？！);
 * - acentos/macrons do romaji (arigatō = arigato);
 * - katakana vs. hiragana (コーヒー = こーひー);
 * - variantes comuns de digitação estilo IME (shi/si, chi/ti, tsu/tu,
 *   fu/hu, ji/zi, sha/sya, cha/tya, ja/jya/zya).
 *
 * O que NÃO é perdoado de propósito: vogal longa omitida/acrescentada
 * (arigato ≠ arigatou) e partícula trocada — são erros reais de escrita.
 * Se o conteúdo quiser aceitar essas formas, basta listá-las em
 * `acceptedAnswers` do exercício.
 */

/** Converte katakana (ァ–ヶ) para hiragana; mantém ー e o resto intactos. */
function katakanaToHiragana(text: string): string {
  return text.replace(/[ァ-ヶ]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

/** Canonicaliza variantes de romaji estilo IME para uma forma única. */
function canonicalizeRomaji(text: string): string {
  return text
    .replace(/sha/g, 'sya')
    .replace(/shu/g, 'syu')
    .replace(/sho/g, 'syo')
    .replace(/cha/g, 'tya')
    .replace(/chu/g, 'tyu')
    .replace(/cho/g, 'tyo')
    .replace(/jya/g, 'zya')
    .replace(/jyu/g, 'zyu')
    .replace(/jyo/g, 'zyo')
    .replace(/ja/g, 'zya')
    .replace(/ju/g, 'zyu')
    .replace(/jo/g, 'zyo')
    .replace(/shi/g, 'si')
    .replace(/chi/g, 'ti')
    .replace(/tsu/g, 'tu')
    .replace(/fu/g, 'hu')
    .replace(/ji/g, 'zi');
}

export function normalizeAnswer(raw: string): string {
  const withoutDiacritics = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const cleaned = withoutDiacritics
    .toLowerCase()
    .replace(/[\s\-'’]/g, '')
    .replace(/[。、.,!?？！・「」]/g, '');
  return canonicalizeRomaji(katakanaToHiragana(cleaned));
}

/** True se a resposta digitada corresponde a alguma forma aceita. */
export function isAcceptedAnswer(input: string, acceptedAnswers: readonly string[]): boolean {
  const normalizedInput = normalizeAnswer(input);
  if (!normalizedInput) return false;
  return acceptedAnswers.some((answer) => normalizeAnswer(answer) === normalizedInput);
}
