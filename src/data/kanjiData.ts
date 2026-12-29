export interface KanjiCharacter {
  id: string; // ex: 'kanji-ichi', 'kanji-yama'
  char: string; // ex: '一', '山'
  meaningPt: string; // ex: 'Um (1)', 'Montanha'
  onyomi: string; // Leitura de origem chinesa, em katakana + romaji: 'イチ (ichi)'
  kunyomi: string; // Leitura japonesa, em hiragana + romaji: 'ひと・つ (hitotsu)'
  exampleWord: {
    jp: string; // Palavra escrita com o kanji: '一つ'
    kana: string; // Leitura em kana, usada no áudio: 'ひとつ' (kanji sem voz ja-JP = silêncio)
    romaji: string;
    pt: string;
  };
  mnemonic: string; // Dica visual criativa em português
  category: 'numero' | 'tempo' | 'natureza' | 'pessoa' | 'lingua' | 'acao' | 'lugar' | 'qualidade';
}

// Primeiros kanji: números de 1 a 10, os sete da semana/natureza (日月火水木金土),
// 人・山・川 e a dupla 本・語 (de 日本語) — 22 no total.
//
// IDs: números pelo som mais comum ao contar (yon, nana, kyuu) e os demais pelo
// kunyomi, que é a palavra quando o kanji aparece sozinho (yama, kawa, hito).
// Assim nenhum id colide (ex.: 三 san × 山 yama, 日 hi × 火 ka).
export const KANJI_LIST: KanjiCharacter[] = [
  // Números (一 a 十)
  {
    id: 'kanji-ichi',
    char: '一',
    meaningPt: 'Um (1)',
    onyomi: 'イチ (ichi)',
    kunyomi: 'ひと・つ (hitotsu)',
    exampleWord: { jp: '一つ', kana: 'ひとつ', romaji: 'hitotsu', pt: 'Um (coisa)' },
    mnemonic: 'Um traço só, deitado: é o número UM na sua forma mais simples.',
    category: 'numero',
  },
  {
    id: 'kanji-ni',
    char: '二',
    meaningPt: 'Dois (2)',
    onyomi: 'ニ (ni)',
    kunyomi: 'ふた・つ (futatsu)',
    exampleWord: { jp: '二つ', kana: 'ふたつ', romaji: 'futatsu', pt: 'Dois (coisas)' },
    mnemonic: 'Dois traços deitados, um sobre o outro: conte, são DOIS.',
    category: 'numero',
  },
  {
    id: 'kanji-san',
    char: '三',
    meaningPt: 'Três (3)',
    onyomi: 'サン (san)',
    kunyomi: 'みっ・つ (mittsu)',
    exampleWord: { jp: '三つ', kana: 'みっつ', romaji: 'mittsu', pt: 'Três (coisas)' },
    mnemonic: 'Três traços empilhados: um, dois, TRÊS. É só contar as linhas!',
    category: 'numero',
  },
  {
    id: 'kanji-yon',
    char: '四',
    meaningPt: 'Quatro (4)',
    onyomi: 'シ (shi)',
    kunyomi: 'よっ・つ、よん (yottsu, yon)',
    exampleWord: { jp: '四つ', kana: 'よっつ', romaji: 'yottsu', pt: 'Quatro (coisas)' },
    mnemonic: 'Uma caixinha de QUATRO lados com algo guardado dentro. Na hora de contar, prefira yon: shi também é o som de "morte".',
    category: 'numero',
  },
  {
    id: 'kanji-go',
    char: '五',
    meaningPt: 'Cinco (5)',
    onyomi: 'ゴ (go)',
    kunyomi: 'いつ・つ (itsutsu)',
    exampleWord: { jp: '五つ', kana: 'いつつ', romaji: 'itsutsu', pt: 'Cinco (coisas)' },
    mnemonic: 'Um zigue-zague preso entre dois traços, como os CINCO dedos dobrando para fechar a mão.',
    category: 'numero',
  },
  {
    id: 'kanji-roku',
    char: '六',
    meaningPt: 'Seis (6)',
    onyomi: 'ロク (roku)',
    kunyomi: 'むっ・つ (muttsu)',
    exampleWord: { jp: '六つ', kana: 'むっつ', romaji: 'muttsu', pt: 'Seis (coisas)' },
    mnemonic: 'Um telhadinho com duas pernas embaixo: SEIS pessoas se abrigando da chuva.',
    category: 'numero',
  },
  {
    id: 'kanji-nana',
    char: '七',
    meaningPt: 'Sete (7)',
    onyomi: 'シチ (shichi)',
    kunyomi: 'なな・つ、なな (nanatsu, nana)',
    exampleWord: { jp: '七つ', kana: 'ななつ', romaji: 'nanatsu', pt: 'Sete (coisas)' },
    mnemonic: 'Quase um 7 virado no espelho, com a perninha cruzando: SETE. Ao contar, nana é o som mais usado.',
    category: 'numero',
  },
  {
    id: 'kanji-hachi',
    char: '八',
    meaningPt: 'Oito (8)',
    onyomi: 'ハチ (hachi)',
    kunyomi: 'やっ・つ (yattsu)',
    exampleWord: { jp: '八つ', kana: 'やっつ', romaji: 'yattsu', pt: 'Oito (coisas)' },
    mnemonic: 'Duas pernas se abrindo para dar OITO passos largos, como um compasso.',
    category: 'numero',
  },
  {
    id: 'kanji-kyuu',
    char: '九',
    meaningPt: 'Nove (9)',
    onyomi: 'キュウ・ク (kyuu, ku)',
    kunyomi: 'ここの・つ (kokonotsu)',
    exampleWord: { jp: '九つ', kana: 'ここのつ', romaji: 'kokonotsu', pt: 'Nove (coisas)' },
    mnemonic: 'Um gancho com a perna dobrada, quase fechando o círculo do NOVE: falta um para o dez!',
    category: 'numero',
  },
  {
    id: 'kanji-juu',
    char: '十',
    meaningPt: 'Dez (10)',
    onyomi: 'ジュウ (juu)',
    kunyomi: 'とお (too)',
    exampleWord: { jp: '十日', kana: 'とおか', romaji: 'tooka', pt: 'Dia 10 / dez dias' },
    mnemonic: 'Um sinal de mais bem no meio: somando tudo, chegamos ao DEZ completo.',
    category: 'numero',
  },

  // Tempo e natureza: os kanji dos dias da semana (日月火水木金土)
  {
    id: 'kanji-hi',
    char: '日',
    meaningPt: 'Sol / dia',
    onyomi: 'ニチ・ジツ (nichi, jitsu)',
    kunyomi: 'ひ (hi)',
    exampleWord: { jp: '日本', kana: 'にほん', romaji: 'nihon', pt: 'Japão (origem do sol)' },
    mnemonic: 'Um sol quadradinho com um traço no meio, nascendo todo DIA. Domingo é o dia do sol: 日曜日 (nichiyoubi).',
    category: 'tempo',
  },
  {
    id: 'kanji-tsuki',
    char: '月',
    meaningPt: 'Lua / mês',
    onyomi: 'ゲツ・ガツ (getsu, gatsu)',
    kunyomi: 'つき (tsuki)',
    exampleWord: { jp: '月曜日', kana: 'げつようび', romaji: 'getsuyoubi', pt: 'Segunda-feira (dia da lua)' },
    mnemonic: 'Uma lua crescente com dois traços de luz dentro. A lua marca o MÊS e a segunda-feira.',
    category: 'tempo',
  },
  {
    id: 'kanji-ka',
    char: '火',
    meaningPt: 'Fogo',
    onyomi: 'カ (ka)',
    kunyomi: 'ひ (hi)',
    exampleWord: { jp: '火曜日', kana: 'かようび', romaji: 'kayoubi', pt: 'Terça-feira (dia do fogo)' },
    mnemonic: 'Uma pessoa de braços abertos com faíscas voando dos lados: é FOGO! (O hi de fogo é xará do hi de sol.)',
    category: 'natureza',
  },
  {
    id: 'kanji-mizu',
    char: '水',
    meaningPt: 'Água',
    onyomi: 'スイ (sui)',
    kunyomi: 'みず (mizu)',
    exampleWord: { jp: '水', kana: 'みず', romaji: 'mizu', pt: 'Água' },
    mnemonic: 'Um rio descendo pelo meio com respingos dos dois lados: ÁGUA corrente. Quarta é o dia da água: 水曜日 (suiyoubi).',
    category: 'natureza',
  },
  {
    id: 'kanji-ki',
    char: '木',
    meaningPt: 'Árvore / madeira',
    onyomi: 'モク・ボク (moku, boku)',
    kunyomi: 'き (ki)',
    exampleWord: { jp: '木', kana: 'き', romaji: 'ki', pt: 'Árvore' },
    mnemonic: 'Tronco no meio, galhos para cima e raízes para baixo: uma ÁRVORE inteirinha. Quinta é o dia da árvore: 木曜日 (mokuyoubi).',
    category: 'natureza',
  },
  {
    id: 'kanji-kin',
    char: '金',
    meaningPt: 'Ouro / dinheiro',
    onyomi: 'キン・コン (kin, kon)',
    kunyomi: 'かね (kane)',
    exampleWord: { jp: 'お金', kana: 'おかね', romaji: 'okane', pt: 'Dinheiro' },
    mnemonic: 'Um telhado sobre a terra com pepitinhas escondidas embaixo: OURO enterrado. Sexta é o dia do ouro: 金曜日 (kinyoubi).',
    category: 'natureza',
  },
  {
    id: 'kanji-tsuchi',
    char: '土',
    meaningPt: 'Terra / solo',
    onyomi: 'ド・ト (do, to)',
    kunyomi: 'つち (tsuchi)',
    exampleWord: { jp: '土曜日', kana: 'どようび', romaji: 'doyoubi', pt: 'Sábado (dia da terra)' },
    mnemonic: 'Um montinho de TERRA plantado sobre o chão, com um brotinho saindo do topo.',
    category: 'natureza',
  },

  // Pessoa e paisagem
  {
    id: 'kanji-hito',
    char: '人',
    meaningPt: 'Pessoa',
    onyomi: 'ジン・ニン (jin, nin)',
    kunyomi: 'ひと (hito)',
    exampleWord: { jp: '日本人', kana: 'にほんじん', romaji: 'nihonjin', pt: 'Pessoa japonesa' },
    mnemonic: 'Duas pernas caminhando, uma apoiando a outra: uma PESSOA andando pela vida.',
    category: 'pessoa',
  },
  {
    id: 'kanji-yama',
    char: '山',
    meaningPt: 'Montanha',
    onyomi: 'サン (san)',
    kunyomi: 'やま (yama)',
    exampleWord: { jp: '富士山', kana: 'ふじさん', romaji: 'fujisan', pt: 'Monte Fuji' },
    mnemonic: 'Três picos lado a lado, o do meio mais alto: uma cordilheira de MONTANHAS.',
    category: 'natureza',
  },
  {
    id: 'kanji-kawa',
    char: '川',
    meaningPt: 'Rio',
    onyomi: 'セン (sen)',
    kunyomi: 'かわ (kawa)',
    exampleWord: { jp: '川', kana: 'かわ', romaji: 'kawa', pt: 'Rio' },
    mnemonic: 'Três linhas de água descendo em paralelo: a correnteza de um RIO.',
    category: 'natureza',
  },
  // Língua e livros (a dupla de 日本語)
  {
    id: 'kanji-hon',
    char: '本',
    meaningPt: 'Livro / origem',
    onyomi: 'ホン (hon)',
    kunyomi: 'もと (moto)',
    exampleWord: { jp: '本', kana: 'ほん', romaji: 'hon', pt: 'Livro' },
    mnemonic: 'Uma árvore (木) com um traço marcando a raiz: a ORIGEM. Do papel da árvore nasce o LIVRO — e 日本 (nihon) é a origem do sol!',
    category: 'lingua',
  },
  {
    id: 'kanji-kotoba',
    char: '語',
    meaningPt: 'Língua / palavra',
    onyomi: 'ゴ (go)',
    kunyomi: 'かた・る (kataru)',
    exampleWord: { jp: '日本語', kana: 'にほんご', romaji: 'nihongo', pt: 'Língua japonesa' },
    mnemonic: 'À esquerda, o radical de falar; à direita, cinco bocas contando histórias: é a LÍNGUA, a palavra falada. 日本語 = língua da origem do sol!',
    category: 'lingua',
  },
];

export const KANJI_BY_ID: Record<string, KanjiCharacter> = Object.fromEntries(
  KANJI_LIST.map((k) => [k.id, k])
);