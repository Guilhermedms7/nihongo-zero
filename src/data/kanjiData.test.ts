import { describe, expect, it } from 'vitest';
import { KANJI_LIST } from './kanjiData';

/**
 * Cobertura da página de kanji: 297 no total — 104 da lista padrão do
 * JLPT N5 e 193 da do N4 (os ~300 acumulados dos dois níveis), sem
 * extras. Auditoria de 2026-12-29: dos 23 antes marcados 'extra', 22
 * são N4 padrão e 私 é N5 padrão; os rótulos foram corrigidos.
 */

// Os 23 que faltavam na página (百千万円 do módulo de compras inclusive).
const FORMERLY_MISSING_N5 = [...'百千万円年名空魚上下中外右左南北国道何言多少立'];

// Antes marcados 'extra': 22 são N4 padrão; 私 é N5 padrão.
const EXTRAS = [...'兄姉弟妹朝昼夜雪春夏秋冬海病院帰知思黒赤青力'];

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
  it('tem 297 kanji: 104 do N5 e 193 do N4, sem extras', () => {
    expect(KANJI_LIST).toHaveLength(297);
    expect(KANJI_LIST.filter((k) => k.level === 'n5')).toHaveLength(104);
    expect(KANJI_LIST.filter((k) => k.level === 'n4')).toHaveLength(193);
    expect(KANJI_LIST.filter((k) => k.level === 'extra')).toHaveLength(0);
    for (const kanji of KANJI_LIST) {
      expect(['n5', 'n4', 'extra'], `${kanji.id} sem level válido`).toContain(kanji.level);
    }
  });

  it('marca como n4 exatamente as duas levas do N4, sem duplicar N5/extras', () => {
    expect(N4).toHaveLength(91);
    expect(N4_2).toHaveLength(80);
    const allN4 = [...N4, ...N4_2, ...EXTRAS];
    expect(allN4).toHaveLength(193);
    expect(new Set(allN4).size).toBe(193);
    const n4Chars = KANJI_LIST.filter((k) => k.level === 'n4').map((k) => k.char);
    expect([...n4Chars].sort()).toEqual([...allN4].sort());
    for (const char of allN4) {
      expect(FORMERLY_MISSING_N5, `${char} não pode ser n5 e n4`).not.toContain(char);
    }
    // 私 é N5 padrão, não extra nem N4.
    expect(KANJI_LIST.find((k) => k.char === '私')?.level).toBe('n5');
  });

  it('inclui os 23 kanji do N5 que faltavam, marcados como n5', () => {
    expect(FORMERLY_MISSING_N5).toHaveLength(23);
    for (const char of FORMERLY_MISSING_N5) {
      const kanji = KANJI_LIST.find((k) => k.char === char);
      expect(kanji, `kanji ${char} faltando`).toBeDefined();
      expect(kanji?.level, `${char} deveria ser n5`).toBe('n5');
    }
  });

  it('não sobra nenhum kanji marcado como extra', () => {
    expect(KANJI_LIST.filter((k) => k.level === 'extra')).toHaveLength(0);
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
