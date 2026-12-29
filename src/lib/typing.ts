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

const LONG_VOWEL_MARKS: Record<string, string> = {
  ā: 'aa', ī: 'ii', ū: 'uu', ē: 'ei', ō: 'ou',
  â: 'aa', î: 'ii', û: 'uu', ê: 'ei', ô: 'ou',
};

export function normalizeAnswer(raw: string): string {
  const expanded = Array.from(raw.normalize('NFC').toLowerCase())
    .map((ch) => LONG_VOWEL_MARKS[ch] ?? ch)
    .join('');
  const withoutDiacritics = expanded.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const cleaned = withoutDiacritics
    .toLowerCase()
    .replace(/[\s\-'’]/g, '')
    .replace(/[。、.,!?？！・「」]/g, '');
  const canonical = canonicalizeRomaji(katakanaToHiragana(cleaned));
  // Variantes ortográficas válidas: wo = を (partícula), shimbun = shinbun.
  return canonical
    .normalize('NFC')
    .replace(/wo/g, 'o')
    .replace(/mb/g, 'nb')
    .replace(/mp/g, 'np')
    .replace(/mm/g, 'nm');
}

/** True se a resposta digitada corresponde a alguma forma aceita. */
/**
 * Variantes de partícula digitadas como se lê/escreve no IME:
 * は como 'ha' (som wa), へ como 'he' (som e), を como 'wo' (som o).
 * Só troca tokens isolados, para não mexer dentro de palavras (hana).
 */
function particleVariants(raw: string): string[] {
  const tokens = raw.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length < 2) return [raw];
  const swapped = tokens.map((token) =>
    token === 'ha' ? 'wa' : token === 'he' ? 'e' : token === 'wo' ? 'o' : token
  );
  return [raw, swapped.join(' ')];
}

export function isAcceptedAnswer(input: string, acceptedAnswers: readonly string[]): boolean {
  const inputForms = particleVariants(input).map(normalizeAnswer).filter(Boolean);
  if (inputForms.length === 0) return false;
  return acceptedAnswers.some((answer) => {
    const forms = particleVariants(answer).map(normalizeAnswer);
    // Potencial aceita が e を (にほんごが/を はなせます): gera a variante
    // só quando a resposta é de potencial, sem liberar troca de partícula geral.
    const isPotential = /dekiru|dekimasu|hanase|yome|kake|kike|mirareru|taberareru|できる|できます|はなせ|よめ|かけ|きけ|みられ|たべられ/.test(answer);
    if (isPotential) {
      forms.push(...forms.map((f) => f.replace(/ga/g, 'o').replace(/が/g, 'を')));
      forms.push(...forms.map((f) => f.replace(/を/g, 'が')));
    }
    return forms.some((form) => inputForms.includes(form));
  });
}
