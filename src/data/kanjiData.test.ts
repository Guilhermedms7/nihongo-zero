import { describe, expect, it } from 'vitest';
import { KANJI_LIST } from './kanjiData';

/**
 * Cobertura da página de kanji: a lista padrão do JLPT N5 inteira (103),
 * mais os extras úteis marcados como level 'extra'. Auditoria de 2026-12-28
 * encontrou 23 kanji do N5 faltando e 23 extras sem marcação.
 */

// Os 23 que faltavam na página (百千万円 do módulo de compras inclusive).
const FORMERLY_MISSING_N5 = [...'百千万円年名空魚上下中外右左南北国道何言多少立'];

// Fora da lista padrão do N5, mantidos de propósito como vocabulário útil.
const EXTRAS = [...'兄姉弟妹私朝昼夜雪春夏秋冬海病院帰知思黒赤青力'];

const KANA_ONLY = /^[぀-ヿー・！？。、\s]+$/;

describe('kanjiData', () => {
  it('tem os 103 kanji do N5 mais 23 extras, todos com level preenchido', () => {
    expect(KANJI_LIST).toHaveLength(126);
    expect(KANJI_LIST.filter((k) => k.level === 'n5')).toHaveLength(103);
    expect(KANJI_LIST.filter((k) => k.level === 'extra')).toHaveLength(23);
    for (const kanji of KANJI_LIST) {
      expect(['n5', 'extra'], `${kanji.id} sem level válido`).toContain(kanji.level);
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
