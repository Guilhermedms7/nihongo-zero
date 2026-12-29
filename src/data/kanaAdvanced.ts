import { KanaCharacter } from '../types';

// Kana avançado: dakuten/handakuten (aspinhas e bolinha) e yoon (ゃゅょ pequenos).
//
// Decisões de ID (para nunca colidir com o kana básico de kanaData.ts):
// - ぢ/ヂ usam id 'h-dji'/'k-dji' e づ/ヅ usam 'h-dzu'/'k-dzu', porque o romaji
//   Hepburn deles (ji/zu) já pertence a じ/ジ ('h-ji'/'k-ji') e ず/ズ ('h-zu'/'k-zu').
// - Yoon usa o romaji da combinação: 'h-kya', 'k-sho', 'h-ja' (じゃ) etc.
// - ぢゃ/ぢゅ/ぢょ não entram: no japonês moderno escreve-se じゃ/じゅ/じょ.

export const DAKUTEN_HIRAGANA: KanaCharacter[] = [
  // Linha do G (が ぎ ぐ げ ご) — base + dakuten (duas aspinhas ゛)
  {
    id: 'h-ga', char: 'が', romaji: 'ga', soundPt: 'GA, como em "gato"',
    system: 'hiragana', row: 'dakuten-g',
    mnemonic: 'か com duas aspinhas (dakuten ゛) vira が: o som engrossa e fica sonoro — GA.',
    exampleWord: { jp: 'がくせい', romaji: 'gakusei', pt: 'Estudante' },
  },
  {
    id: 'h-gi', char: 'ぎ', romaji: 'gi', soundPt: 'GUI, como em "guia"',
    system: 'hiragana', row: 'dakuten-g',
    mnemonic: 'き com duas aspinhas (dakuten ゛) vira ぎ: o som engrossa e fica sonoro — GI.',
    exampleWord: { jp: 'ぎんこう', romaji: 'ginkou', pt: 'Banco (instituição)' },
  },
  {
    id: 'h-gu', char: 'ぐ', romaji: 'gu', soundPt: 'GU, como em "gula"',
    system: 'hiragana', row: 'dakuten-g',
    mnemonic: 'く com duas aspinhas (dakuten ゛) vira ぐ: o som engrossa e fica sonoro — GU.',
    exampleWord: { jp: 'かぐ', romaji: 'kagu', pt: 'Móveis' },
  },
  {
    id: 'h-ge', char: 'げ', romaji: 'ge', soundPt: 'GUÊ fechado, como em "guerra"',
    system: 'hiragana', row: 'dakuten-g',
    mnemonic: 'け com duas aspinhas (dakuten ゛) vira げ: o som engrossa e fica sonoro — GE.',
    exampleWord: { jp: 'げんき', romaji: 'genki', pt: 'Bem, com energia' },
  },
  {
    id: 'h-go', char: 'ご', romaji: 'go', soundPt: 'GÔ fechado, como em "gosto"',
    system: 'hiragana', row: 'dakuten-g',
    mnemonic: 'こ com duas aspinhas (dakuten ゛) vira ご: o som engrossa e fica sonoro — GO.',
    exampleWord: { jp: 'ごはん', romaji: 'gohan', pt: 'Arroz cozido / refeição' },
  },

  // Linha do Z (ざ じ ず ぜ ぞ) — base + dakuten (duas aspinhas ゛)
  {
    id: 'h-za', char: 'ざ', romaji: 'za', soundPt: 'ZA, como em "zebra"',
    system: 'hiragana', row: 'dakuten-z',
    mnemonic: 'さ com duas aspinhas (dakuten ゛) vira ざ: o som engrossa e fica sonoro — ZA.',
    exampleWord: { jp: 'ざっし', romaji: 'zasshi', pt: 'Revista' },
  },
  {
    id: 'h-ji', char: 'じ', romaji: 'ji', soundPt: 'JI, como em "jiló" (DJI bem suave)',
    system: 'hiragana', row: 'dakuten-z',
    mnemonic: 'し com duas aspinhas (dakuten ゛) vira じ: o som engrossa e fica sonoro — JI.',
    exampleWord: { jp: 'じかん', romaji: 'jikan', pt: 'Tempo / horário' },
  },
  {
    id: 'h-zu', char: 'ず', romaji: 'zu', soundPt: 'ZU, como em "zumbi"',
    system: 'hiragana', row: 'dakuten-z',
    mnemonic: 'す com duas aspinhas (dakuten ゛) vira ず: o som engrossa e fica sonoro — ZU.',
    exampleWord: { jp: 'すずしい', romaji: 'suzushii', pt: 'Fresco, agradável (clima)' },
  },
  {
    id: 'h-ze', char: 'ぜ', romaji: 'ze', soundPt: 'ZÊ fechado, como em "zelo"',
    system: 'hiragana', row: 'dakuten-z',
    mnemonic: 'せ com duas aspinhas (dakuten ゛) vira ぜ: o som engrossa e fica sonoro — ZE.',
    exampleWord: { jp: 'かぜ', romaji: 'kaze', pt: 'Vento' },
  },
  {
    id: 'h-zo', char: 'ぞ', romaji: 'zo', soundPt: 'ZÔ fechado, como em "zona"',
    system: 'hiragana', row: 'dakuten-z',
    mnemonic: 'そ com duas aspinhas (dakuten ゛) vira ぞ: o som engrossa e fica sonoro — ZO.',
    exampleWord: { jp: 'ぞう', romaji: 'zou', pt: 'Elefante' },
  },

  // Linha do D (だ ぢ づ で ど) — base + dakuten (duas aspinhas ゛)
  {
    id: 'h-da', char: 'だ', romaji: 'da', soundPt: 'DA, como em "dado"',
    system: 'hiragana', row: 'dakuten-d',
    mnemonic: 'た com duas aspinhas (dakuten ゛) vira だ: o som engrossa e fica sonoro — DA.',
    exampleWord: { jp: 'だいがく', romaji: 'daigaku', pt: 'Universidade' },
  },
  {
    id: 'h-dji', char: 'ぢ', romaji: 'ji', soundPt: 'JI, igual ao de じ/ジ (grafia rara hoje)',
    system: 'hiragana', row: 'dakuten-d',
    mnemonic: 'ち com duas aspinhas (dakuten ゛) vira ぢ: o som engrossa e fica sonoro — JI. Hoje quase sempre se escreve じ/ジ no lugar; ぢ/ヂ sobrevive em poucas palavras.',
    exampleWord: { jp: 'はなぢ', romaji: 'hanaji', pt: 'Sangramento pelo nariz' },
  },
  {
    id: 'h-dzu', char: 'づ', romaji: 'zu', soundPt: 'ZU, igual ao de ず/ズ (grafia rara hoje)',
    system: 'hiragana', row: 'dakuten-d',
    mnemonic: 'つ com duas aspinhas (dakuten ゛) vira づ: o som engrossa e fica sonoro — ZU. Hoje quase sempre se escreve ず/ズ no lugar; づ/ヅ sobrevive em poucas palavras.',
    exampleWord: { jp: 'つづく', romaji: 'tsuzuku', pt: 'Continuar' },
  },
  {
    id: 'h-de', char: 'で', romaji: 'de', soundPt: 'DÊ fechado, como em "dedo"',
    system: 'hiragana', row: 'dakuten-d',
    mnemonic: 'て com duas aspinhas (dakuten ゛) vira で: o som engrossa e fica sonoro — DE.',
    exampleWord: { jp: 'でんしゃ', romaji: 'densha', pt: 'Trem' },
  },
  {
    id: 'h-do', char: 'ど', romaji: 'do', soundPt: 'DÔ fechado, como em "dono"',
    system: 'hiragana', row: 'dakuten-d',
    mnemonic: 'と com duas aspinhas (dakuten ゛) vira ど: o som engrossa e fica sonoro — DO.',
    exampleWord: { jp: 'どこ', romaji: 'doko', pt: 'Onde' },
  },

  // Linha do B (ば び ぶ べ ぼ) — base + dakuten (duas aspinhas ゛)
  {
    id: 'h-ba', char: 'ば', romaji: 'ba', soundPt: 'BA, como em "banana"',
    system: 'hiragana', row: 'dakuten-b',
    mnemonic: 'は com duas aspinhas (dakuten ゛) vira ば: o som engrossa e fica sonoro — BA.',
    exampleWord: { jp: 'かばん', romaji: 'kaban', pt: 'Bolsa / mochila' },
  },
  {
    id: 'h-bi', char: 'び', romaji: 'bi', soundPt: 'BI, como em "bico"',
    system: 'hiragana', row: 'dakuten-b',
    mnemonic: 'ひ com duas aspinhas (dakuten ゛) vira び: o som engrossa e fica sonoro — BI.',
    exampleWord: { jp: 'たび', romaji: 'tabi', pt: 'Viagem' },
  },
  {
    id: 'h-bu', char: 'ぶ', romaji: 'bu', soundPt: 'BU, como em "bule"',
    system: 'hiragana', row: 'dakuten-b',
    mnemonic: 'ふ com duas aspinhas (dakuten ゛) vira ぶ: o som engrossa e fica sonoro — BU.',
    exampleWord: { jp: 'ぶた', romaji: 'buta', pt: 'Porco' },
  },
  {
    id: 'h-be', char: 'べ', romaji: 'be', soundPt: 'BÊ fechado, como o começo de "bebê"',
    system: 'hiragana', row: 'dakuten-b',
    mnemonic: 'へ com duas aspinhas (dakuten ゛) vira べ: o som engrossa e fica sonoro — BE.',
    exampleWord: { jp: 'たべもの', romaji: 'tabemono', pt: 'Comida' },
  },
  {
    id: 'h-bo', char: 'ぼ', romaji: 'bo', soundPt: 'BÔ fechado, como em "bolo"',
    system: 'hiragana', row: 'dakuten-b',
    mnemonic: 'ほ com duas aspinhas (dakuten ゛) vira ぼ: o som engrossa e fica sonoro — BO.',
    exampleWord: { jp: 'ぼうし', romaji: 'boushi', pt: 'Chapéu / boné' },
  },

  // Linha do P (ぱ ぴ ぷ ぺ ぽ) — base + handakuten (bolinha ゜)
  {
    id: 'h-pa', char: 'ぱ', romaji: 'pa', soundPt: 'PA, como em "pato"',
    system: 'hiragana', row: 'handakuten-p',
    mnemonic: 'は com uma bolinha (handakuten ゜) vira ぱ: o H aspirado vira P de repente — PA!',
    exampleWord: { jp: 'やっぱり', romaji: 'yappari', pt: 'Como eu imaginava / afinal' },
  },
  {
    id: 'h-pi', char: 'ぴ', romaji: 'pi', soundPt: 'PI, como em "pipa"',
    system: 'hiragana', row: 'handakuten-p',
    mnemonic: 'ひ com uma bolinha (handakuten ゜) vira ぴ: o H aspirado vira P de repente — PI!',
    exampleWord: { jp: 'えんぴつ', romaji: 'enpitsu', pt: 'Lápis' },
  },
  {
    id: 'h-pu', char: 'ぷ', romaji: 'pu', soundPt: 'PU, como em "pulo"',
    system: 'hiragana', row: 'handakuten-p',
    mnemonic: 'ふ com uma bolinha (handakuten ゜) vira ぷ: o H aspirado vira P de repente — PU!',
    exampleWord: { jp: 'てんぷら', romaji: 'tenpura', pt: 'Tempurá' },
  },
  {
    id: 'h-pe', char: 'ぺ', romaji: 'pe', soundPt: 'PÊ fechado, como em "você" com P na frente',
    system: 'hiragana', row: 'handakuten-p',
    mnemonic: 'へ com uma bolinha (handakuten ゜) vira ぺ: o H aspirado vira P de repente — PE!',
    exampleWord: { jp: 'ぺらぺら', romaji: 'perapera', pt: 'Fluente (fala)' },
  },
  {
    id: 'h-po', char: 'ぽ', romaji: 'po', soundPt: 'PÔ fechado, como em "povo"',
    system: 'hiragana', row: 'handakuten-p',
    mnemonic: 'ほ com uma bolinha (handakuten ゜) vira ぽ: o H aspirado vira P de repente — PO!',
    exampleWord: { jp: 'さんぽ', romaji: 'sanpo', pt: 'Passeio / caminhada' },
  },
];

export const DAKUTEN_KATAKANA: KanaCharacter[] = [
  // Linha do G (ガ ギ グ ゲ ゴ) — base + dakuten (duas aspinhas ゛)
  {
    id: 'k-ga', char: 'ガ', romaji: 'ga', soundPt: 'GA, como em "gato"',
    system: 'katakana', row: 'dakuten-g',
    mnemonic: 'カ com duas aspinhas (dakuten ゛) vira ガ: o som engrossa e fica sonoro — GA.',
    exampleWord: { jp: 'ガラス', romaji: 'garasu', pt: 'Vidro' },
  },
  {
    id: 'k-gi', char: 'ギ', romaji: 'gi', soundPt: 'GUI, como em "guia"',
    system: 'katakana', row: 'dakuten-g',
    mnemonic: 'キ com duas aspinhas (dakuten ゛) vira ギ: o som engrossa e fica sonoro — GI.',
    exampleWord: { jp: 'ギター', romaji: 'gitaa', pt: 'Violão / guitarra' },
  },
  {
    id: 'k-gu', char: 'グ', romaji: 'gu', soundPt: 'GU, como em "gula"',
    system: 'katakana', row: 'dakuten-g',
    mnemonic: 'ク com duas aspinhas (dakuten ゛) vira グ: o som engrossa e fica sonoro — GU.',
    exampleWord: { jp: 'グループ', romaji: 'guruupu', pt: 'Grupo' },
  },
  {
    id: 'k-ge', char: 'ゲ', romaji: 'ge', soundPt: 'GUÊ fechado, como em "guerra"',
    system: 'katakana', row: 'dakuten-g',
    mnemonic: 'ケ com duas aspinhas (dakuten ゛) vira ゲ: o som engrossa e fica sonoro — GE.',
    exampleWord: { jp: 'ゲーム', romaji: 'geemu', pt: 'Jogo (game)' },
  },
  {
    id: 'k-go', char: 'ゴ', romaji: 'go', soundPt: 'GÔ fechado, como em "gosto"',
    system: 'katakana', row: 'dakuten-g',
    mnemonic: 'コ com duas aspinhas (dakuten ゛) vira ゴ: o som engrossa e fica sonoro — GO.',
    exampleWord: { jp: 'ゴール', romaji: 'gooru', pt: 'Gol / meta' },
  },

  // Linha do Z (ザ ジ ズ ゼ ゾ) — base + dakuten (duas aspinhas ゛)
  {
    id: 'k-za', char: 'ザ', romaji: 'za', soundPt: 'ZA, como em "zebra"',
    system: 'katakana', row: 'dakuten-z',
    mnemonic: 'サ com duas aspinhas (dakuten ゛) vira ザ: o som engrossa e fica sonoro — ZA.',
    exampleWord: { jp: 'ピザ', romaji: 'piza', pt: 'Pizza' },
  },
  {
    id: 'k-ji', char: 'ジ', romaji: 'ji', soundPt: 'JI, como em "jiló" (DJI bem suave)',
    system: 'katakana', row: 'dakuten-z',
    mnemonic: 'シ com duas aspinhas (dakuten ゛) vira ジ: o som engrossa e fica sonoro — JI.',
    exampleWord: { jp: 'ジーンズ', romaji: 'jiinzu', pt: 'Jeans (calça)' },
  },
  {
    id: 'k-zu', char: 'ズ', romaji: 'zu', soundPt: 'ZU, como em "zumbi"',
    system: 'katakana', row: 'dakuten-z',
    mnemonic: 'ス com duas aspinhas (dakuten ゛) vira ズ: o som engrossa e fica sonoro — ZU.',
    exampleWord: { jp: 'ズボン', romaji: 'zubon', pt: 'Calça' },
  },
  {
    id: 'k-ze', char: 'ゼ', romaji: 'ze', soundPt: 'ZÊ fechado, como em "zelo"',
    system: 'katakana', row: 'dakuten-z',
    mnemonic: 'セ com duas aspinhas (dakuten ゛) vira ゼ: o som engrossa e fica sonoro — ZE.',
    exampleWord: { jp: 'ゼロ', romaji: 'zero', pt: 'Zero' },
  },
  {
    id: 'k-zo', char: 'ゾ', romaji: 'zo', soundPt: 'ZÔ fechado, como em "zona"',
    system: 'katakana', row: 'dakuten-z',
    mnemonic: 'ソ com duas aspinhas (dakuten ゛) vira ゾ: o som engrossa e fica sonoro — ZO.',
    exampleWord: { jp: 'ゾンビ', romaji: 'zonbi', pt: 'Zumbi' },
  },

  // Linha do D (ダ ヂ ヅ デ ド) — base + dakuten (duas aspinhas ゛)
  {
    id: 'k-da', char: 'ダ', romaji: 'da', soundPt: 'DA, como em "dado"',
    system: 'katakana', row: 'dakuten-d',
    mnemonic: 'タ com duas aspinhas (dakuten ゛) vira ダ: o som engrossa e fica sonoro — DA.',
    exampleWord: { jp: 'ダンス', romaji: 'dansu', pt: 'Dança' },
  },
  {
    id: 'k-dji', char: 'ヂ', romaji: 'ji', soundPt: 'JI, igual ao de じ/ジ (grafia rara hoje)',
    system: 'katakana', row: 'dakuten-d',
    mnemonic: 'チ com duas aspinhas (dakuten ゛) vira ヂ: o som engrossa e fica sonoro — JI. Hoje quase sempre se escreve じ/ジ no lugar; ぢ/ヂ sobrevive em poucas palavras.',
    exampleWord: { jp: 'チヂミ', romaji: 'chijimi', pt: 'Panqueca coreana' },
  },
  {
    id: 'k-dzu', char: 'ヅ', romaji: 'zu', soundPt: 'ZU, igual ao de ず/ズ (grafia rara hoje)',
    system: 'katakana', row: 'dakuten-d',
    mnemonic: 'ツ com duas aspinhas (dakuten ゛) vira ヅ: o som engrossa e fica sonoro — ZU. Hoje quase sempre se escreve ず/ズ no lugar; づ/ヅ sobrevive em poucas palavras.',
    exampleWord: { jp: 'ヅラ', romaji: 'zura', pt: 'Peruca (gíria)' },
  },
  {
    id: 'k-de', char: 'デ', romaji: 'de', soundPt: 'DÊ fechado, como em "dedo"',
    system: 'katakana', row: 'dakuten-d',
    mnemonic: 'テ com duas aspinhas (dakuten ゛) vira デ: o som engrossa e fica sonoro — DE.',
    exampleWord: { jp: 'デパート', romaji: 'depaato', pt: 'Loja de departamentos' },
  },
  {
    id: 'k-do', char: 'ド', romaji: 'do', soundPt: 'DÔ fechado, como em "dono"',
    system: 'katakana', row: 'dakuten-d',
    mnemonic: 'ト com duas aspinhas (dakuten ゛) vira ド: o som engrossa e fica sonoro — DO.',
    exampleWord: { jp: 'ドア', romaji: 'doa', pt: 'Porta' },
  },

  // Linha do B (バ ビ ブ ベ ボ) — base + dakuten (duas aspinhas ゛)
  {
    id: 'k-ba', char: 'バ', romaji: 'ba', soundPt: 'BA, como em "banana"',
    system: 'katakana', row: 'dakuten-b',
    mnemonic: 'ハ com duas aspinhas (dakuten ゛) vira バ: o som engrossa e fica sonoro — BA.',
    exampleWord: { jp: 'バス', romaji: 'basu', pt: 'Ônibus' },
  },
  {
    id: 'k-bi', char: 'ビ', romaji: 'bi', soundPt: 'BI, como em "bico"',
    system: 'katakana', row: 'dakuten-b',
    mnemonic: 'ヒ com duas aspinhas (dakuten ゛) vira ビ: o som engrossa e fica sonoro — BI.',
    exampleWord: { jp: 'ビール', romaji: 'biiru', pt: 'Cerveja' },
  },
  {
    id: 'k-bu', char: 'ブ', romaji: 'bu', soundPt: 'BU, como em "bule"',
    system: 'katakana', row: 'dakuten-b',
    mnemonic: 'フ com duas aspinhas (dakuten ゛) vira ブ: o som engrossa e fica sonoro — BU.',
    exampleWord: { jp: 'ブラジル', romaji: 'burajiru', pt: 'Brasil' },
  },
  {
    id: 'k-be', char: 'ベ', romaji: 'be', soundPt: 'BÊ fechado, como o começo de "bebê"',
    system: 'katakana', row: 'dakuten-b',
    mnemonic: 'ヘ com duas aspinhas (dakuten ゛) vira ベ: o som engrossa e fica sonoro — BE.',
    exampleWord: { jp: 'ベッド', romaji: 'beddo', pt: 'Cama' },
  },
  {
    id: 'k-bo', char: 'ボ', romaji: 'bo', soundPt: 'BÔ fechado, como em "bolo"',
    system: 'katakana', row: 'dakuten-b',
    mnemonic: 'ホ com duas aspinhas (dakuten ゛) vira ボ: o som engrossa e fica sonoro — BO.',
    exampleWord: { jp: 'ボール', romaji: 'booru', pt: 'Bola' },
  },

  // Linha do P (パ ピ プ ペ ポ) — base + handakuten (bolinha ゜)
  {
    id: 'k-pa', char: 'パ', romaji: 'pa', soundPt: 'PA, como em "pato"',
    system: 'katakana', row: 'handakuten-p',
    mnemonic: 'ハ com uma bolinha (handakuten ゜) vira パ: o H aspirado vira P de repente — PA!',
    exampleWord: { jp: 'パン', romaji: 'pan', pt: 'Pão' },
  },
  {
    id: 'k-pi', char: 'ピ', romaji: 'pi', soundPt: 'PI, como em "pipa"',
    system: 'katakana', row: 'handakuten-p',
    mnemonic: 'ヒ com uma bolinha (handakuten ゜) vira ピ: o H aspirado vira P de repente — PI!',
    exampleWord: { jp: 'ピアノ', romaji: 'piano', pt: 'Piano' },
  },
  {
    id: 'k-pu', char: 'プ', romaji: 'pu', soundPt: 'PU, como em "pulo"',
    system: 'katakana', row: 'handakuten-p',
    mnemonic: 'フ com uma bolinha (handakuten ゜) vira プ: o H aspirado vira P de repente — PU!',
    exampleWord: { jp: 'プール', romaji: 'puuru', pt: 'Piscina' },
  },
  {
    id: 'k-pe', char: 'ペ', romaji: 'pe', soundPt: 'PÊ fechado, como em "você" com P na frente',
    system: 'katakana', row: 'handakuten-p',
    mnemonic: 'ヘ com uma bolinha (handakuten ゜) vira ペ: o H aspirado vira P de repente — PE!',
    exampleWord: { jp: 'ペン', romaji: 'pen', pt: 'Caneta' },
  },
  {
    id: 'k-po', char: 'ポ', romaji: 'po', soundPt: 'PÔ fechado, como em "povo"',
    system: 'katakana', row: 'handakuten-p',
    mnemonic: 'ホ com uma bolinha (handakuten ゜) vira ポ: o H aspirado vira P de repente — PO!',
    exampleWord: { jp: 'ポケット', romaji: 'poketto', pt: 'Bolso' },
  },
];

export const YOON_HIRAGANA: KanaCharacter[] = [
  // きゃ きゅ きょ
  {
    id: 'h-kya', char: 'きゃ', romaji: 'kya', soundPt: 'QUIÁ numa sílaba só, como em "quiabo" rapidinho',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'き + ゃ pequeno = きゃ: junte tudo num som só, bem rapidinho (KYA), sem falar o I do き.',
    exampleWord: { jp: 'きゃく', romaji: 'kyaku', pt: 'Cliente / visitante' },
  },
  {
    id: 'h-kyu', char: 'きゅ', romaji: 'kyu', soundPt: 'QUIÚ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'き + ゅ pequeno = きゅ: junte tudo num som só, bem rapidinho (KYU), sem falar o I do き.',
    exampleWord: { jp: 'きゅうり', romaji: 'kyuuri', pt: 'Pepino' },
  },
  {
    id: 'h-kyo', char: 'きょ', romaji: 'kyo', soundPt: 'QUIÔ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'き + ょ pequeno = きょ: junte tudo num som só, bem rapidinho (KYO), sem falar o I do き.',
    exampleWord: { jp: 'きょう', romaji: 'kyou', pt: 'Hoje' },
  },

  // しゃ しゅ しょ
  {
    id: 'h-sha', char: 'しゃ', romaji: 'sha', soundPt: 'XÁ, como o começo de "xícara"',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'し + ゃ pequeno = しゃ: junte tudo num som só, bem rapidinho (SHA), sem falar o I do し.',
    exampleWord: { jp: 'しゃしん', romaji: 'shashin', pt: 'Foto' },
  },
  {
    id: 'h-shu', char: 'しゅ', romaji: 'shu', soundPt: 'XÚ, como em "chuchu" mas com som de X',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'し + ゅ pequeno = しゅ: junte tudo num som só, bem rapidinho (SHU), sem falar o I do し.',
    exampleWord: { jp: 'しゅくだい', romaji: 'shukudai', pt: 'Lição de casa' },
  },
  {
    id: 'h-sho', char: 'しょ', romaji: 'sho', soundPt: 'XÔ, como em "show"',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'し + ょ pequeno = しょ: junte tudo num som só, bem rapidinho (SHO), sem falar o I do し.',
    exampleWord: { jp: 'としょかん', romaji: 'toshokan', pt: 'Biblioteca' },
  },

  // ちゃ ちゅ ちょ
  {
    id: 'h-cha', char: 'ちゃ', romaji: 'cha', soundPt: 'TCHÁ, como em "tchau"',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ち + ゃ pequeno = ちゃ: junte tudo num som só, bem rapidinho (CHA), sem falar o I do ち.',
    exampleWord: { jp: 'おちゃ', romaji: 'ocha', pt: 'Chá verde' },
  },
  {
    id: 'h-chu', char: 'ちゅ', romaji: 'chu', soundPt: 'TCHÚ numa sílaba só (som de TCH + U)',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ち + ゅ pequeno = ちゅ: junte tudo num som só, bem rapidinho (CHU), sem falar o I do ち.',
    exampleWord: { jp: 'ちゅうごく', romaji: 'chuugoku', pt: 'China' },
  },
  {
    id: 'h-cho', char: 'ちょ', romaji: 'cho', soundPt: 'TCHÔ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ち + ょ pequeno = ちょ: junte tudo num som só, bem rapidinho (CHO), sem falar o I do ち.',
    exampleWord: { jp: 'ちょっと', romaji: 'chotto', pt: 'Um pouquinho / com licença' },
  },

  // にゃ にゅ にょ
  {
    id: 'h-nya', char: 'にゃ', romaji: 'nya', soundPt: 'NHÁ, como o final de "minha" rapidinho',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'に + ゃ pequeno = にゃ: junte tudo num som só, bem rapidinho (NYA), sem falar o I do に.',
    exampleWord: { jp: 'にゃん', romaji: 'nyan', pt: 'Miau (som do gato)' },
  },
  {
    id: 'h-nyu', char: 'にゅ', romaji: 'nyu', soundPt: 'NHÚ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'に + ゅ pequeno = にゅ: junte tudo num som só, bem rapidinho (NYU), sem falar o I do に.',
    exampleWord: { jp: 'にゅうがく', romaji: 'nyuugaku', pt: 'Ingresso na escola / universidade' },
  },
  {
    id: 'h-nyo', char: 'にょ', romaji: 'nyo', soundPt: 'NHÔ, como em "nhoque"',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'に + ょ pequeno = にょ: junte tudo num som só, bem rapidinho (NYO), sem falar o I do に.',
    exampleWord: { jp: 'にょうぼう', romaji: 'nyoubou', pt: 'Esposa (termo tradicional)' },
  },

  // ひゃ ひゅ ひょ
  {
    id: 'h-hya', char: 'ひゃ', romaji: 'hya', soundPt: 'HIÁ aspirado (H de risada + IÁ), numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ひ + ゃ pequeno = ひゃ: junte tudo num som só, bem rapidinho (HYA), sem falar o I do ひ.',
    exampleWord: { jp: 'ひゃく', romaji: 'hyaku', pt: 'Cem (100)' },
  },
  {
    id: 'h-hyu', char: 'ひゅ', romaji: 'hyu', soundPt: 'HIÚ aspirado, numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ひ + ゅ pequeno = ひゅ: junte tudo num som só, bem rapidinho (HYU), sem falar o I do ひ.',
    exampleWord: { jp: 'ひゅうひゅう', romaji: 'hyuuhyuu', pt: 'Vento assobiando (onomatopeia)' },
  },
  {
    id: 'h-hyo', char: 'ひょ', romaji: 'hyo', soundPt: 'HIÔ aspirado, numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ひ + ょ pequeno = ひょ: junte tudo num som só, bem rapidinho (HYO), sem falar o I do ひ.',
    exampleWord: { jp: 'ひょう', romaji: 'hyou', pt: 'Tabela / gráfico' },
  },

  // みゃ みゅ みょ
  {
    id: 'h-mya', char: 'みゃ', romaji: 'mya', soundPt: 'MIÁ numa sílaba só, como o começo de "miado" rapidinho',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'み + ゃ pequeno = みゃ: junte tudo num som só, bem rapidinho (MYA), sem falar o I do み.',
    exampleWord: { jp: 'みゃく', romaji: 'myaku', pt: 'Pulso (batimento)' },
  },
  {
    id: 'h-myu', char: 'みゅ', romaji: 'myu', soundPt: 'MIÚ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'み + ゅ pequeno = みゅ: junte tudo num som só, bem rapidinho (MYU), sem falar o I do み.',
    exampleWord: { jp: 'みゅうじかる', romaji: 'myuujikaru', pt: 'Musical (teatro)' },
  },
  {
    id: 'h-myo', char: 'みょ', romaji: 'myo', soundPt: 'MIÔ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'み + ょ pequeno = みょ: junte tudo num som só, bem rapidinho (MYO), sem falar o I do み.',
    exampleWord: { jp: 'みょうじ', romaji: 'myouji', pt: 'Sobrenome' },
  },

  // りゃ りゅ りょ
  {
    id: 'h-rya', char: 'りゃ', romaji: 'rya', soundPt: 'RIÁ com R fraquinho, numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'り + ゃ pequeno = りゃ: junte tudo num som só, bem rapidinho (RYA), sem falar o I do り.',
    exampleWord: { jp: 'りゃく', romaji: 'ryaku', pt: 'Abreviação / forma curta' },
  },
  {
    id: 'h-ryu', char: 'りゅ', romaji: 'ryu', soundPt: 'RIÚ com R fraquinho, numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'り + ゅ pequeno = りゅ: junte tudo num som só, bem rapidinho (RYU), sem falar o I do り.',
    exampleWord: { jp: 'りゅう', romaji: 'ryuu', pt: 'Dragão' },
  },
  {
    id: 'h-ryo', char: 'りょ', romaji: 'ryo', soundPt: 'RIÔ com R fraquinho, numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'り + ょ pequeno = りょ: junte tudo num som só, bem rapidinho (RYO), sem falar o I do り.',
    exampleWord: { jp: 'りょこう', romaji: 'ryokou', pt: 'Viagem' },
  },

  // ぎゃ ぎゅ ぎょ
  {
    id: 'h-gya', char: 'ぎゃ', romaji: 'gya', soundPt: 'GUIÁ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ぎ + ゃ pequeno = ぎゃ: junte tudo num som só, bem rapidinho (GYA), sem falar o I do ぎ.',
    exampleWord: { jp: 'ぎゃく', romaji: 'gyaku', pt: 'Contrário / inverso' },
  },
  {
    id: 'h-gyu', char: 'ぎゅ', romaji: 'gyu', soundPt: 'GUIÚ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ぎ + ゅ pequeno = ぎゅ: junte tudo num som só, bem rapidinho (GYU), sem falar o I do ぎ.',
    exampleWord: { jp: 'ぎゅうにく', romaji: 'gyuuniku', pt: 'Carne bovina' },
  },
  {
    id: 'h-gyo', char: 'ぎょ', romaji: 'gyo', soundPt: 'GUIÔ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ぎ + ょ pequeno = ぎょ: junte tudo num som só, bem rapidinho (GYO), sem falar o I do ぎ.',
    exampleWord: { jp: 'ぎょうざ', romaji: 'gyouza', pt: 'Guioza' },
  },

  // じゃ じゅ じょ
  {
    id: 'h-ja', char: 'じゃ', romaji: 'ja', soundPt: 'DJÁ suave, como em "já" com um D na frente',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'じ + ゃ pequeno = じゃ: junte tudo num som só, bem rapidinho (JA), sem falar o I do じ.',
    exampleWord: { jp: 'じゃあ', romaji: 'jaa', pt: 'Então... / até mais' },
  },
  {
    id: 'h-ju', char: 'じゅ', romaji: 'ju', soundPt: 'DJÚ suave, como o começo de "julho"',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'じ + ゅ pequeno = じゅ: junte tudo num som só, bem rapidinho (JU), sem falar o I do じ.',
    exampleWord: { jp: 'じゅう', romaji: 'juu', pt: 'Dez (10)' },
  },
  {
    id: 'h-jo', char: 'じょ', romaji: 'jo', soundPt: 'DJÔ suave, como o começo de "jogo"',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'じ + ょ pequeno = じょ: junte tudo num som só, bem rapidinho (JO), sem falar o I do じ.',
    exampleWord: { jp: 'じょうず', romaji: 'jouzu', pt: 'Habilidoso / bom em algo' },
  },

  // びゃ びゅ びょ
  {
    id: 'h-bya', char: 'びゃ', romaji: 'bya', soundPt: 'BIÁ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'び + ゃ pequeno = びゃ: junte tudo num som só, bem rapidinho (BYA), sem falar o I do び.',
    exampleWord: { jp: 'さんびゃく', romaji: 'sanbyaku', pt: 'Trezentos (300)' },
  },
  {
    id: 'h-byu', char: 'びゅ', romaji: 'byu', soundPt: 'BIÚ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'び + ゅ pequeno = びゅ: junte tudo num som só, bem rapidinho (BYU), sem falar o I do び.',
    exampleWord: { jp: 'びゅうびゅう', romaji: 'byuubyuu', pt: 'Vento forte uivando (onomatopeia)' },
  },
  {
    id: 'h-byo', char: 'びょ', romaji: 'byo', soundPt: 'BIÔ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'び + ょ pequeno = びょ: junte tudo num som só, bem rapidinho (BYO), sem falar o I do び.',
    exampleWord: { jp: 'びょういん', romaji: 'byouin', pt: 'Hospital' },
  },

  // ぴゃ ぴゅ ぴょ
  {
    id: 'h-pya', char: 'ぴゃ', romaji: 'pya', soundPt: 'PIÁ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ぴ + ゃ pequeno = ぴゃ: junte tudo num som só, bem rapidinho (PYA), sem falar o I do ぴ.',
    exampleWord: { jp: 'ろっぴゃく', romaji: 'roppyaku', pt: 'Seiscentos (600)' },
  },
  {
    id: 'h-pyu', char: 'ぴゅ', romaji: 'pyu', soundPt: 'PIÚ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ぴ + ゅ pequeno = ぴゅ: junte tudo num som só, bem rapidinho (PYU), sem falar o I do ぴ.',
    exampleWord: { jp: 'ぴゅうぴゅう', romaji: 'pyuupyuu', pt: 'Assobio (onomatopeia)' },
  },
  {
    id: 'h-pyo', char: 'ぴょ', romaji: 'pyo', soundPt: 'PIÔ numa sílaba só',
    system: 'hiragana', row: 'yoon',
    mnemonic: 'ぴ + ょ pequeno = ぴょ: junte tudo num som só, bem rapidinho (PYO), sem falar o I do ぴ.',
    exampleWord: { jp: 'ぴょんぴょん', romaji: 'pyonpyon', pt: 'Pulando sem parar' },
  },
];

export const YOON_KATAKANA: KanaCharacter[] = [
  // キャ キュ キョ
  {
    id: 'k-kya', char: 'キャ', romaji: 'kya', soundPt: 'QUIÁ numa sílaba só, como em "quiabo" rapidinho',
    system: 'katakana', row: 'yoon',
    mnemonic: 'キ + ャ pequeno = キャ: junte tudo num som só, bem rapidinho (KYA), sem falar o I do キ.',
    exampleWord: { jp: 'キャンプ', romaji: 'kyanpu', pt: 'Acampamento / camping' },
  },
  {
    id: 'k-kyu', char: 'キュ', romaji: 'kyu', soundPt: 'QUIÚ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'キ + ュ pequeno = キュ: junte tudo num som só, bem rapidinho (KYU), sem falar o I do キ.',
    exampleWord: { jp: 'キューバ', romaji: 'kyuuba', pt: 'Cuba' },
  },
  {
    id: 'k-kyo', char: 'キョ', romaji: 'kyo', soundPt: 'QUIÔ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'キ + ョ pequeno = キョ: junte tudo num som só, bem rapidinho (KYO), sem falar o I do キ.',
    exampleWord: { jp: 'キョロキョロ', romaji: 'kyorokyoro', pt: 'Olhando para todos os lados' },
  },

  // シャ シュ ショ
  {
    id: 'k-sha', char: 'シャ', romaji: 'sha', soundPt: 'XÁ, como o começo de "xícara"',
    system: 'katakana', row: 'yoon',
    mnemonic: 'シ + ャ pequeno = シャ: junte tudo num som só, bem rapidinho (SHA), sem falar o I do シ.',
    exampleWord: { jp: 'シャワー', romaji: 'shawaa', pt: 'Chuveiro' },
  },
  {
    id: 'k-shu', char: 'シュ', romaji: 'shu', soundPt: 'XÚ, como em "chuchu" mas com som de X',
    system: 'katakana', row: 'yoon',
    mnemonic: 'シ + ュ pequeno = シュ: junte tudo num som só, bem rapidinho (SHU), sem falar o I do シ.',
    exampleWord: { jp: 'シューズ', romaji: 'shuuzu', pt: 'Sapatos / tênis' },
  },
  {
    id: 'k-sho', char: 'ショ', romaji: 'sho', soundPt: 'XÔ, como em "show"',
    system: 'katakana', row: 'yoon',
    mnemonic: 'シ + ョ pequeno = ショ: junte tudo num som só, bem rapidinho (SHO), sem falar o I do シ.',
    exampleWord: { jp: 'ショッピング', romaji: 'shoppingu', pt: 'Compras / shopping' },
  },

  // チャ チュ チョ
  {
    id: 'k-cha', char: 'チャ', romaji: 'cha', soundPt: 'TCHÁ, como em "tchau"',
    system: 'katakana', row: 'yoon',
    mnemonic: 'チ + ャ pequeno = チャ: junte tudo num som só, bem rapidinho (CHA), sem falar o I do チ.',
    exampleWord: { jp: 'チャンス', romaji: 'chansu', pt: 'Chance / oportunidade' },
  },
  {
    id: 'k-chu', char: 'チュ', romaji: 'chu', soundPt: 'TCHÚ numa sílaba só (som de TCH + U)',
    system: 'katakana', row: 'yoon',
    mnemonic: 'チ + ュ pequeno = チュ: junte tudo num som só, bem rapidinho (CHU), sem falar o I do チ.',
    exampleWord: { jp: 'チューブ', romaji: 'chuubu', pt: 'Tubo / bisnaga' },
  },
  {
    id: 'k-cho', char: 'チョ', romaji: 'cho', soundPt: 'TCHÔ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'チ + ョ pequeno = チョ: junte tudo num som só, bem rapidinho (CHO), sem falar o I do チ.',
    exampleWord: { jp: 'チョコレート', romaji: 'chokoreeto', pt: 'Chocolate' },
  },

  // ニャ ニュ ニョ
  {
    id: 'k-nya', char: 'ニャ', romaji: 'nya', soundPt: 'NHÁ, como o final de "minha" rapidinho',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ニ + ャ pequeno = ニャ: junte tudo num som só, bem rapidinho (NYA), sem falar o I do ニ.',
    exampleWord: { jp: 'ニャー', romaji: 'nyaa', pt: 'Miau (som do gato)' },
  },
  {
    id: 'k-nyu', char: 'ニュ', romaji: 'nyu', soundPt: 'NHÚ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ニ + ュ pequeno = ニュ: junte tudo num som só, bem rapidinho (NYU), sem falar o I do ニ.',
    exampleWord: { jp: 'ニュース', romaji: 'nyuusu', pt: 'Notícias' },
  },
  {
    id: 'k-nyo', char: 'ニョ', romaji: 'nyo', soundPt: 'NHÔ, como em "nhoque"',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ニ + ョ pequeno = ニョ: junte tudo num som só, bem rapidinho (NYO), sem falar o I do ニ.',
    exampleWord: { jp: 'ニョッキ', romaji: 'nyokki', pt: 'Nhoque' },
  },

  // ヒャ ヒュ ヒョ
  {
    id: 'k-hya', char: 'ヒャ', romaji: 'hya', soundPt: 'HIÁ aspirado (H de risada + IÁ), numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ヒ + ャ pequeno = ヒャ: junte tudo num som só, bem rapidinho (HYA), sem falar o I do ヒ.',
    exampleWord: { jp: 'ヒャヒャ', romaji: 'hyahya', pt: 'Risadinha (onomatopeia)' },
  },
  {
    id: 'k-hyu', char: 'ヒュ', romaji: 'hyu', soundPt: 'HIÚ aspirado, numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ヒ + ュ pequeno = ヒュ: junte tudo num som só, bem rapidinho (HYU), sem falar o I do ヒ.',
    exampleWord: { jp: 'ヒューマン', romaji: 'hyuuman', pt: 'Humano' },
  },
  {
    id: 'k-hyo', char: 'ヒョ', romaji: 'hyo', soundPt: 'HIÔ aspirado, numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ヒ + ョ pequeno = ヒョ: junte tudo num som só, bem rapidinho (HYO), sem falar o I do ヒ.',
    exampleWord: { jp: 'ヒョウ', romaji: 'hyou', pt: 'Leopardo' },
  },

  // ミャ ミュ ミョ
  {
    id: 'k-mya', char: 'ミャ', romaji: 'mya', soundPt: 'MIÁ numa sílaba só, como o começo de "miado" rapidinho',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ミ + ャ pequeno = ミャ: junte tudo num som só, bem rapidinho (MYA), sem falar o I do ミ.',
    exampleWord: { jp: 'ミャンマー', romaji: 'myanmaa', pt: 'Mianmar' },
  },
  {
    id: 'k-myu', char: 'ミュ', romaji: 'myu', soundPt: 'MIÚ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ミ + ュ pequeno = ミュ: junte tudo num som só, bem rapidinho (MYU), sem falar o I do ミ.',
    exampleWord: { jp: 'ミュージック', romaji: 'myuujikku', pt: 'Música' },
  },
  {
    id: 'k-myo', char: 'ミョ', romaji: 'myo', soundPt: 'MIÔ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ミ + ョ pequeno = ミョ: junte tudo num som só, bem rapidinho (MYO), sem falar o I do ミ.',
    exampleWord: { jp: 'ミョウガ', romaji: 'myouga', pt: 'Myoga (gengibre japonês)' },
  },

  // リャ リュ リョ
  {
    id: 'k-rya', char: 'リャ', romaji: 'rya', soundPt: 'RIÁ com R fraquinho, numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'リ + ャ pequeno = リャ: junte tudo num som só, bem rapidinho (RYA), sem falar o I do リ.',
    exampleWord: { jp: 'リャマ', romaji: 'ryama', pt: 'Lhama' },
  },
  {
    id: 'k-ryu', char: 'リュ', romaji: 'ryu', soundPt: 'RIÚ com R fraquinho, numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'リ + ュ pequeno = リュ: junte tudo num som só, bem rapidinho (RYU), sem falar o I do リ.',
    exampleWord: { jp: 'リュック', romaji: 'ryukku', pt: 'Mochila' },
  },
  {
    id: 'k-ryo', char: 'リョ', romaji: 'ryo', soundPt: 'RIÔ com R fraquinho, numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'リ + ョ pequeno = リョ: junte tudo num som só, bem rapidinho (RYO), sem falar o I do リ.',
    exampleWord: { jp: 'マトリョーシカ', romaji: 'matoryooshika', pt: 'Matriosca (boneca russa)' },
  },

  // ギャ ギュ ギョ
  {
    id: 'k-gya', char: 'ギャ', romaji: 'gya', soundPt: 'GUIÁ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ギ + ャ pequeno = ギャ: junte tudo num som só, bem rapidinho (GYA), sem falar o I do ギ.',
    exampleWord: { jp: 'ギャグ', romaji: 'gyagu', pt: 'Piada' },
  },
  {
    id: 'k-gyu', char: 'ギュ', romaji: 'gyu', soundPt: 'GUIÚ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ギ + ュ pequeno = ギュ: junte tudo num som só, bem rapidinho (GYU), sem falar o I do ギ.',
    exampleWord: { jp: 'ギュッと', romaji: 'gyutto', pt: 'Apertando firme (onomatopeia)' },
  },
  {
    id: 'k-gyo', char: 'ギョ', romaji: 'gyo', soundPt: 'GUIÔ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ギ + ョ pequeno = ギョ: junte tudo num som só, bem rapidinho (GYO), sem falar o I do ギ.',
    exampleWord: { jp: 'ギョーザ', romaji: 'gyooza', pt: 'Guioza' },
  },

  // ジャ ジュ ジョ
  {
    id: 'k-ja', char: 'ジャ', romaji: 'ja', soundPt: 'DJÁ suave, como em "já" com um D na frente',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ジ + ャ pequeno = ジャ: junte tudo num som só, bem rapidinho (JA), sem falar o I do ジ.',
    exampleWord: { jp: 'ジャム', romaji: 'jamu', pt: 'Geleia' },
  },
  {
    id: 'k-ju', char: 'ジュ', romaji: 'ju', soundPt: 'DJÚ suave, como o começo de "julho"',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ジ + ュ pequeno = ジュ: junte tudo num som só, bem rapidinho (JU), sem falar o I do ジ.',
    exampleWord: { jp: 'ジュース', romaji: 'juusu', pt: 'Suco' },
  },
  {
    id: 'k-jo', char: 'ジョ', romaji: 'jo', soundPt: 'DJÔ suave, como o começo de "jogo"',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ジ + ョ pequeno = ジョ: junte tudo num som só, bem rapidinho (JO), sem falar o I do ジ.',
    exampleWord: { jp: 'ジョギング', romaji: 'jogingu', pt: 'Corrida (jogging)' },
  },

  // ビャ ビュ ビョ
  {
    id: 'k-bya', char: 'ビャ', romaji: 'bya', soundPt: 'BIÁ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ビ + ャ pequeno = ビャ: junte tudo num som só, bem rapidinho (BYA), sem falar o I do ビ.',
    exampleWord: { jp: 'ビャクダン', romaji: 'byakudan', pt: 'Sândalo (madeira perfumada)' },
  },
  {
    id: 'k-byu', char: 'ビュ', romaji: 'byu', soundPt: 'BIÚ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ビ + ュ pequeno = ビュ: junte tudo num som só, bem rapidinho (BYU), sem falar o I do ビ.',
    exampleWord: { jp: 'インタビュー', romaji: 'intabyuu', pt: 'Entrevista' },
  },
  {
    id: 'k-byo', char: 'ビョ', romaji: 'byo', soundPt: 'BIÔ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ビ + ョ pequeno = ビョ: junte tudo num som só, bem rapidinho (BYO), sem falar o I do ビ.',
    exampleWord: { jp: 'ビョーン', romaji: 'byoon', pt: 'Boing! (mola, onomatopeia)' },
  },

  // ピャ ピュ ピョ
  {
    id: 'k-pya', char: 'ピャ', romaji: 'pya', soundPt: 'PIÁ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ピ + ャ pequeno = ピャ: junte tudo num som só, bem rapidinho (PYA), sem falar o I do ピ.',
    exampleWord: { jp: 'ロッピャク', romaji: 'roppyaku', pt: 'Seiscentos (600)' },
  },
  {
    id: 'k-pyu', char: 'ピュ', romaji: 'pyu', soundPt: 'PIÚ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ピ + ュ pequeno = ピュ: junte tudo num som só, bem rapidinho (PYU), sem falar o I do ピ.',
    exampleWord: { jp: 'ピュア', romaji: 'pyua', pt: 'Puro' },
  },
  {
    id: 'k-pyo', char: 'ピョ', romaji: 'pyo', soundPt: 'PIÔ numa sílaba só',
    system: 'katakana', row: 'yoon',
    mnemonic: 'ピ + ョ pequeno = ピョ: junte tudo num som só, bem rapidinho (PYO), sem falar o I do ピ.',
    exampleWord: { jp: 'ピョンピョン', romaji: 'pyonpyon', pt: 'Pulando sem parar' },
  },
];

export const ADVANCED_KANA_LIST: KanaCharacter[] = [
  ...DAKUTEN_HIRAGANA,
  ...DAKUTEN_KATAKANA,
  ...YOON_HIRAGANA,
  ...YOON_KATAKANA,
];

export const ADVANCED_KANA_BY_ID: Record<string, KanaCharacter> = Object.fromEntries(
  ADVANCED_KANA_LIST.map((k) => [k.id, k])
);

export const ADVANCED_ROWS_META: { key: string; label: string; description: string }[] = [
  { key: 'dakuten-g', label: 'Linha do G (GA · GI · GU · GE · GO)', description: 'か行 com aspinhas: o K engrossa e vira G' },
  { key: 'dakuten-z', label: 'Linha do Z (ZA · JI · ZU · ZE · ZO)', description: 'さ行 com aspinhas: atenção ao JI' },
  { key: 'dakuten-d', label: 'Linha do D (DA · JI · ZU · DE · DO)', description: 'た行 com aspinhas: ぢ e づ são raros hoje' },
  { key: 'dakuten-b', label: 'Linha do B (BA · BI · BU · BE · BO)', description: 'は行 com aspinhas: o H vira B' },
  { key: 'handakuten-p', label: 'Linha do P (PA · PI · PU · PE · PO)', description: 'は行 com bolinha: o H vira P' },
  { key: 'yoon', label: 'Combinações Yoon (KYA · SHA · CHA...)', description: 'Kana da linha do I + ゃゅょ pequenos, um som só' },
];

export interface SmallKanaNote {
  char: string;
  romaji: string;
  title: string;
  description: string;
}

// Os "pequenos" que mudam o ritmo da palavra: pausa, alongamento e sons combinados.
export const SMALL_KANA_NOTES: SmallKanaNote[] = [
  {
    char: 'っ / ッ',
    romaji: '(pausa)',
    title: 'O pequeno っ: uma pausinha antes da consoante',
    description:
      'O っ pequeno não tem som próprio: ele segura o ar por um instante e dobra a consoante seguinte. Em きって (kitte, selo) você fala "ki" + pausa + "tte", como o corte seco de "qu-eta" em português. Não confunda com o つ grande (tsu): tamanho aqui muda a palavra!',
  },
  {
    char: 'ー',
    romaji: '(alongamento)',
    title: 'O traço ー: vogal esticada no katakana',
    description:
      'No katakana, o traço ー alonga a vogal anterior, como segurar a nota: コーヒー (koohii, café) tem o Ô e o Í bem esticados. Ele aparece quase só em palavras estrangeiras e é horizontal na escrita horizontal (vertical quando o texto é vertical).',
  },
  {
    char: 'ゃゅょ / ャュョ',
    romaji: 'ya / yu / yo (pequenos)',
    title: 'Os pequenos ゃゅょ: dois kana, um som só',
    description:
      'Depois de um kana da linha do I (き, し, ち...), o ゃ/ゅ/ょ pequeno gruda nele e forma uma sílaba só: き + ょ = きょ (kyo), como em きょう (kyou, hoje). Se o よ fosse grande (きよ, kiyo), seriam duas sílabas separadas. É o mesmo truque de しゃしん (shashin, foto) e でんしゃ (densha, trem).',
  },
  {
    char: 'ああ・いい・うう',
    romaji: 'aa / ii / uu',
    title: 'Vogal longa no hiragana: repete a vogal (A, I, U)',
    description:
      'No hiragana não há traço ー: para alongar A, I ou U, repete-se a vogal. おかあさん (okaasan, mãe) tem o A esticado, おにいさん (oniisan, irmão mais velho) estica o I e くうき (kuuki, ar) estica o U. Segure a vogal o dobro do tempo, sem falar duas vezes.',
  },
  {
    char: 'えい・おう',
    romaji: 'ei / ou (longos)',
    title: 'Vogal longa no hiragana: E vira EI, O vira OU',
    description:
      'Para alongar o E usa-se い depois: せんせい (sensei, professor) soa "sensêê", com o E esticado. Para alongar o O usa-se う depois: とうきょう (Toukyou, Tóquio) e おとうさん (otousan, pai) têm o Ô bem longo. No romaji escrevemos ei/ou, mas na fala é uma vogal só, comprida.',
  },
];
