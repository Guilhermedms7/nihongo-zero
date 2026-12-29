import { describe, expect, it } from 'vitest';
import { KANJI_LIST } from './kanjiData';

/**
 * Cobertura da página de kanji: a lista padrão do JLPT N5 inteira (103),
 * as duas levas do JLPT N4 (91 + 80 = 171, quase os ~300 acumulados do
 * N5 + N4) e os extras úteis marcados como level 'extra' (23). Auditoria de
 * 2026-12-28 encontrou 23 kanji do N5 faltando e 23 extras sem marcação.
 */

// Os 23 que faltavam na página (百千万円 do módulo de compras inclusive).
const FORMERLY_MISSING_N5 = [...'百千万円年名空魚上下中外右左南北国道何言多少立'];

// Fora da lista padrão do N5, mantidos de propósito como vocabulário útil.
const EXTRAS = [...'兄姉弟妹私朝昼夜雪春夏秋冬海病院帰知思黒赤青力'];

// Primeira leva do N4: verbos do dia a dia, adjetivos, natureza, sociedade,
// lugares, língua, tempo, posições e contadores.
const N4 = [
  ...'働始終送迎借貸返払押引急乗降着脱閉開止歩走泳疲教習',
  ...'強弱重軽暗明早速遅近遠楽忙暑寒',
  ...'島森池石風雲星光',
  ...'医者員族親彼客誰',
  ...'屋場所町村橋館室庭',
  ...'字文漢英辞題歌写紙',
  ...'曜晩夕昔回',
  ...'次辺側階両横角',
  ...'番号枚台冊',
];

// Segunda leva do N4: clássicos restantes por frequência/utilidade —
// ações, qualidades e conceitos, corpo, língua e estudo, natureza e
// comida, lugares e posições, número e medida.
const N4_2 = [
  ...'運転進渡通置持待売作使忘覚用合考切飛取集住',
  ...'味色形同別特有無要広狭太細丸便利元最事物不主正代悪美薬品服',
  ...'自他心体頭顔',
  ...'音問答試勉画映意声図',
  ...'林湖岩砂飯肉',
  ...'港京都部地内方',
  ...'度',
];

const KANA_ONLY = /^[぀-ヿー・！？。、\s]+$/;

describe('kanjiData', () => {
  it('tem os 103 kanji do N5 e 23 extras (e 171 do N4 quando a unidade entra), todos com level preenchido', () => {
    const n4Count = KANJI_LIST.filter((k) => k.level === 'n4').length;
    expect([0, 171]).toContain(n4Count);
    expect(KANJI_LIST).toHaveLength(126 + n4Count);
    expect(KANJI_LIST.filter((k) => k.level === 'n5')).toHaveLength(103);
    expect(KANJI_LIST.filter((k) => k.level === 'extra')).toHaveLength(23);
    for (const kanji of KANJI_LIST) {
      expect(['n5', 'n4', 'extra'], `${kanji.id} sem level válido`).toContain(kanji.level);
    }
  });

  it('marca como n4 exatamente as duas levas do N4, sem duplicar N5/extras', () => {
    expect(N4).toHaveLength(91);
    expect(N4_2).toHaveLength(80);
    const allN4 = [...N4, ...N4_2];
    expect(allN4).toHaveLength(171);
    expect(new Set(allN4).size).toBe(171);
    const n4Chars = KANJI_LIST.filter((k) => k.level === 'n4').map((k) => k.char);
    // Na branch só-N5 a leva ainda não entrou; com a Unidade N4, é exata.
    if (n4Chars.length > 0) {
      expect([...n4Chars].sort()).toEqual([...allN4].sort());
    }
    for (const char of allN4) {
      expect(EXTRAS, `${char} não pode ser extra e n4`).not.toContain(char);
      expect(FORMERLY_MISSING_N5, `${char} não pode ser n5 e n4`).not.toContain(char);
    }
  });

  it('inclui os 23 kanji do N5 que faltavam, marcados como n5', () => {
    expect(FORMERLY_MISSING_N5).toHaveLength(23);
    for (const char of FORMERLY_MISSING_N5) {
      const kanji = KANJI_LIST.find((k) => k.char === char);
      expect(kanji, `kanji ${char} faltando`).toBeDefined();
      expect(kanji?.level, `${char} deveria ser n5`).toBe('n5');
    }
  });

  it('marca como extra exatamente os kanji fora da lista do N5', () => {
    const extraChars = KANJI_LIST.filter((k) => k.level === 'extra').map((k) => k.char);
    expect([...extraChars].sort()).toEqual([...EXTRAS].sort());
  });

  it('ids e caracteres são únicos', () => {
    const ids = KANJI_LIST.map((k) => k.id);
    const chars = KANJI_LIST.map((k) => k.char);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(chars).size).toBe(chars.length);
  });

  it('exampleWord.kana (texto do áudio) é só kana, sem kanji', () => {
    for (const kanji of KANJI_LIST) {
      expect(kanji.exampleWord.kana.length, `${kanji.id} sem leitura em kana`).toBeGreaterThan(0);
      expect(
        KANA_ONLY.test(kanji.exampleWord.kana),
        `${kanji.id} leitura "${kanji.exampleWord.kana}" não é só kana`
      ).toBe(true);
      // A palavra de exemplo precisa conter o próprio kanji.
      expect(
        kanji.exampleWord.jp.includes(kanji.char),
        `${kanji.id} exemplo "${kanji.exampleWord.jp}" não contém ${kanji.char}`
      ).toBe(true);
    }
  });

  it('百・千・万・円 estão na categoria de números e posições têm categoria própria', () => {
    for (const char of '百千万円') {
      expect(KANJI_LIST.find((k) => k.char === char)?.category, char).toBe('numero');
    }
    for (const char of '上下中外右左南北東西') {
      expect(KANJI_LIST.find((k) => k.char === char)?.category, char).toBe('posicao');
    }
  });
});
