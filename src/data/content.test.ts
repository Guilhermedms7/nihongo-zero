import { describe, expect, it } from 'vitest';
import { ALL_KANA, KANA_BY_ID } from './kanaData';
import { ADVANCED_KANA_BY_ID, ADVANCED_KANA_LIST } from './kanaAdvanced';
import { KANJI_LIST } from './kanjiData';
import { VOCABULARY_LIST, VOCAB_BY_ID } from './vocabularyData';
import {
  ALL_LESSONS,
  MODULES_LIST,
  N4_LESSONS,
  N4_MODULES_LIST,
  N5_LESSONS,
  N5_MODULES_LIST,
} from './modulesData';

/**
 * Validação de conteúdo: roda com `npm run validate` (e faz parte de `npm test`).
 * Garante que nenhuma referência entre módulos/lições/kana/vocabulário quebra
 * silenciosamente quando conteúdo novo é adicionado.
 */

const ALL_KANA_IDS = new Set([
  ...Object.keys(KANA_BY_ID),
  ...Object.keys(ADVANCED_KANA_BY_ID),
]);

function expectUnique(ids: string[], label: string) {
  const seen = new Set<string>();
  const dupes = ids.filter((id) => (seen.has(id) ? true : (seen.add(id), false)));
  expect(dupes, `${label} duplicados: ${dupes.join(', ')}`).toEqual([]);
}

describe('estrutura geral', () => {
  it('Seção 1 · N5: 36 módulos/108 lições; Seção 2 · N4: 25 módulos numerados do 1', () => {
    expect(N5_MODULES_LIST).toHaveLength(36);
    expect(N5_LESSONS).toHaveLength(108);
    // N4 completo: 15 módulos de núcleo/temas + 9 temáticos de vocabulário
    // e gramática de ligação + módulo final de leitura/escuta/simulado.
    expect(N4_MODULES_LIST).toHaveLength(25);
    expect(N4_LESSONS).toHaveLength(N4_MODULES_LIST.length * 3);
    expect(MODULES_LIST).toHaveLength(N5_MODULES_LIST.length + N4_MODULES_LIST.length);
    expect(ALL_LESSONS).toHaveLength(N5_LESSONS.length + N4_LESSONS.length);

    // Numeração em sequência DENTRO de cada unidade (N4 recomeça do 1).
    for (const unitModules of [N5_MODULES_LIST, N4_MODULES_LIST]) {
      unitModules.forEach((mod, i) => {
        expect(mod.number, `${mod.id} fora de sequência na seção`).toBe(i + 1);
        expect(mod.lessons).toHaveLength(3);
        expect(mod.miniDialogue.exchanges.length).toBeGreaterThanOrEqual(3);
        mod.lessons.forEach((lesson, j) => {
          expect(lesson.moduleId).toBe(mod.id);
          expect(lesson.order).toBe(j + 1);
          expect(lesson.steps.length).toBeGreaterThanOrEqual(4);
          expect(lesson.xpReward).toBeGreaterThan(0);
        });
      });
    }
  });

  it('convenção de seção e ids: N5 legado sem prefixo, N4 com prefixo n4', () => {
    for (const mod of N5_MODULES_LIST) {
      expect(mod.unit ?? 'n5').toBe('n5');
      expect(mod.id).toBe(`mod-${mod.number}`);
      mod.lessons.forEach((lesson, j) => {
        expect(lesson.id).toBe(`m${mod.number}-l${j + 1}`);
      });
      expect(mod.miniDialogue.id).toBe(`diag-mod-${mod.number}`);
    }
    for (const mod of N4_MODULES_LIST) {
      expect(mod.unit).toBe('n4');
      expect(mod.id).toBe(`mod-n4-${mod.number}`);
      mod.lessons.forEach((lesson, j) => {
        expect(lesson.id).toBe(`n4-m${mod.number}-l${j + 1}`);
      });
      expect(mod.miniDialogue.id).toBe(`dlg-n4-m${mod.number}`);
    }
  });

  it('ids de módulos, lições, diálogos, kana, vocabulário e kanji são únicos', () => {
    expectUnique(MODULES_LIST.map((m) => m.id), 'módulos');
    expectUnique(ALL_LESSONS.map((l) => l.id), 'lições');
    expectUnique(MODULES_LIST.map((m) => m.miniDialogue.id), 'diálogos');
    expectUnique([...ALL_KANA, ...ADVANCED_KANA_LIST].map((k) => k.id), 'kana');
    expectUnique(VOCABULARY_LIST.map((v) => v.id), 'vocabulário');
    expectUnique(KANJI_LIST.map((k) => k.id), 'kanji');
  });

  it('kana básico tem 92 e avançado tem 116 (58 por sistema)', () => {
    expect(ALL_KANA).toHaveLength(92);
    expect(ADVANCED_KANA_LIST).toHaveLength(116);
  });
});

describe('referências das lições', () => {
  it('todo unlockedKanaIds/unlockedVocabIds e kanaIds/vocabIds dos steps existe', () => {
    for (const lesson of ALL_LESSONS) {
      for (const id of lesson.unlockedKanaIds) {
        expect(ALL_KANA_IDS.has(id), `${lesson.id} desbloqueia kana inexistente ${id}`).toBe(true);
      }
      for (const id of lesson.unlockedVocabIds) {
        expect(VOCAB_BY_ID[id], `${lesson.id} desbloqueia vocab inexistente ${id}`).toBeDefined();
      }
      for (const step of lesson.steps) {
        if (step.type === 'kana-intro') {
          for (const id of step.kanaIds) {
            expect(ALL_KANA_IDS.has(id), `${step.id} cita kana inexistente ${id}`).toBe(true);
          }
        }
        if (step.type === 'vocab-intro') {
          for (const id of step.vocabIds) {
            expect(VOCAB_BY_ID[id], `${step.id} cita vocab inexistente ${id}`).toBeDefined();
          }
        }
      }
    }
  });

  it('vocabulário aponta para módulo/lição existentes e é desbloqueado em algum lugar', () => {
    const lessonIds = new Set(ALL_LESSONS.map((l) => l.id));
    const moduleIds = new Set(MODULES_LIST.map((m) => m.id));
    const unlocked = new Set(ALL_LESSONS.flatMap((l) => l.unlockedVocabIds));
    for (const vocab of VOCABULARY_LIST) {
      expect(moduleIds.has(vocab.moduleId), `${vocab.id} módulo inválido`).toBe(true);
      expect(lessonIds.has(vocab.lessonId), `${vocab.id} lição inválida`).toBe(true);
      expect(unlocked.has(vocab.id), `${vocab.id} nunca é desbloqueado`).toBe(true);
      expect(vocab.jp.length).toBeGreaterThan(0);
      expect(vocab.romaji.length).toBeGreaterThan(0);
      expect(vocab.pt.length).toBeGreaterThan(0);
    }
  });
});

describe('exercícios e diálogos', () => {
  it('cada exercício de múltipla escolha/escuta tem exatamente 1 opção correta com feedback', () => {
    for (const lesson of ALL_LESSONS) {
      for (const step of lesson.steps) {
        if (step.type !== 'exercise') continue;
        const ex = step.exercise;
        expect(ex.explanation.length, `${ex.id} sem explanation`).toBeGreaterThan(0);
        if (ex.type === 'block-builder') {
          const blockIds = new Set(ex.availableBlocks.map((b) => b.id));
          expectUnique(ex.availableBlocks.map((b) => b.id), `blocos de ${ex.id}`);
          for (const id of ex.correctOrderIds) {
            expect(blockIds.has(id), `${ex.id} ordem cita bloco inexistente ${id}`).toBe(true);
          }
          expect(ex.correctOrderIds.length).toBeGreaterThanOrEqual(2);
        } else if (ex.type === 'shadowing') {
          expect(ex.phraseJp.length).toBeGreaterThan(0);
          expect(ex.phrasePt.length).toBeGreaterThan(0);
        } else if (ex.type === 'typing') {
          expect(ex.acceptedAnswers.length, `${ex.id} sem respostas aceitas`).toBeGreaterThan(0);
          expect(ex.answerJp.length).toBeGreaterThan(0);
          expect(ex.answerRomaji.length).toBeGreaterThan(0);
        } else {
          const correct = ex.options.filter((o) => o.isCorrect);
          expect(correct, `${ex.id} deve ter 1 opção correta`).toHaveLength(1);
          expect(ex.options.length).toBeGreaterThanOrEqual(3);
          for (const opt of ex.options) {
            expect(opt.feedback.length, `${ex.id}/${opt.id} sem feedback`).toBeGreaterThan(0);
          }
          if (ex.type === 'audio-listen') {
            expect(ex.audioText.length).toBeGreaterThan(0);
          }
        }
      }
    }
  });

  it('cada troca de diálogo tem exatamente 1 resposta correta com feedback', () => {
    for (const mod of MODULES_LIST) {
      for (const exchange of mod.miniDialogue.exchanges) {
        const correct = exchange.choices.filter((c) => c.isCorrect);
        expect(correct, `${exchange.id} deve ter 1 escolha correta`).toHaveLength(1);
        expect(exchange.choices.length).toBeGreaterThanOrEqual(3);
        for (const choice of exchange.choices) {
          expect(choice.feedback.length).toBeGreaterThan(0);
          expect(choice.jp.length).toBeGreaterThan(0);
          expect(choice.romaji.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('cada lição tem pelo menos 2 exercícios', () => {
    for (const lesson of ALL_LESSONS) {
      const exercises = lesson.steps.filter((s) => s.type === 'exercise');
      expect(exercises.length, `${lesson.id} com poucos exercícios`).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('progressão pedagógica (pré-requisitos)', () => {
  it('todo kana desbloqueado foi apresentado em kana-intro na mesma lição ou antes, sem duplicar', () => {
    const introduced = new Set<string>();
    const unlockedOnce = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      for (const step of lesson.steps) {
        if (step.type === 'kana-intro') step.kanaIds.forEach((id) => introduced.add(id));
      }
      for (const id of lesson.unlockedKanaIds) {
        expect(introduced.has(id), `${lesson.id} desbloqueia ${id} sem kana-intro prévio`).toBe(true);
        expect(unlockedOnce.has(id), `${id} desbloqueado duas vezes (${lesson.id})`).toBe(false);
        unlockedOnce.add(id);
      }
    }
  });

  it('os 92 kana básicos são apresentados e desbloqueados até o fim da trilha', () => {
    const introduced = new Set<string>();
    const unlocked = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      for (const step of lesson.steps) {
        if (step.type === 'kana-intro') step.kanaIds.forEach((id) => introduced.add(id));
      }
      lesson.unlockedKanaIds.forEach((id) => unlocked.add(id));
    }
    for (const kana of ALL_KANA) {
      expect(introduced.has(kana.id), `${kana.id} (${kana.char}) nunca é apresentado`).toBe(true);
      expect(unlocked.has(kana.id), `${kana.id} (${kana.char}) nunca é desbloqueado`).toBe(true);
    }
  });

  it('vocabulário é desbloqueado exatamente na lição declarada, uma única vez', () => {
    const unlockCount = new Map<string, number>();
    for (const lesson of ALL_LESSONS) {
      for (const id of lesson.unlockedVocabIds) {
        unlockCount.set(id, (unlockCount.get(id) ?? 0) + 1);
        expect(VOCAB_BY_ID[id]?.lessonId, `${id} desbloqueado em ${lesson.id}, declarado em ${VOCAB_BY_ID[id]?.lessonId}`).toBe(lesson.id);
      }
    }
    for (const [id, count] of unlockCount) {
      expect(count, `${id} desbloqueado ${count} vezes`).toBe(1);
    }
  });

  it('ids de steps são únicos em toda a trilha', () => {
    expectUnique(ALL_LESSONS.flatMap((l) => l.steps.map((s) => s.id)), 'steps');
  });
});

describe('áudio sem kanji (TTS sem voz japonesa não lê kanji)', () => {
  // Sem voz ja-JP instalada, a Web Speech API fica em silêncio diante de
  // kanji; kana ela pelo menos tenta ler. Todo texto que vai para o áudio
  // (speak/AudioButtons) precisa ser só kana/pontuação.
  const CJK = /[㐀-鿿]/;
  const KANA_ONLY = /^[぀-ヿー・！？。、\s]+$/;

  it('todo exampleWord de kanji tem leitura em kana, só kana', () => {
    for (const kanji of KANJI_LIST) {
      expect(kanji.exampleWord.kana.length, `${kanji.id} sem leitura em kana`).toBeGreaterThan(0);
      expect(
        KANA_ONLY.test(kanji.exampleWord.kana),
        `${kanji.id} leitura "${kanji.exampleWord.kana}" não é só kana`
      ).toBe(true);
    }
  });

  it('nenhum texto de áudio da trilha contém kanji', () => {
    const audioTexts: [string, string][] = [];
    for (const vocab of VOCABULARY_LIST) audioTexts.push([vocab.id, vocab.jp]);
    for (const kana of [...ALL_KANA, ...ADVANCED_KANA_LIST]) {
      audioTexts.push([kana.id, kana.char]);
      audioTexts.push([`${kana.id}/exemplo`, kana.exampleWord.jp]);
    }
    for (const mod of MODULES_LIST) {
      for (const exchange of mod.miniDialogue.exchanges) {
        audioTexts.push([exchange.id, exchange.npcJp]);
        exchange.choices.forEach((c) => audioTexts.push([c.id, c.jp]));
      }
      for (const lesson of mod.lessons) {
        for (const step of lesson.steps) {
          if (step.type === 'theory') {
            step.examples?.forEach((ex) => audioTexts.push([step.id, ex.jp]));
          }
          if (step.type !== 'exercise') continue;
          const ex = step.exercise;
          if (ex.type === 'block-builder') {
            audioTexts.push([ex.id, ex.fullJp]);
            ex.availableBlocks.forEach((b) => audioTexts.push([b.id, b.jp]));
          } else if (ex.type === 'shadowing') {
          expect(ex.phraseJp.length).toBeGreaterThan(0);
          expect(ex.phrasePt.length).toBeGreaterThan(0);
        } else if (ex.type === 'typing') {
            audioTexts.push([ex.id, ex.answerJp]);
          } else {
            if (ex.audioText) audioTexts.push([ex.id, ex.audioText]);
            ex.options.forEach((o) => {
              if (o.jp) audioTexts.push([o.id, o.jp]);
            });
          }
        }
      }
    }
    for (const [id, text] of audioTexts) {
      expect(CJK.test(text), `${id} manda kanji para o áudio: "${text}"`).toBe(false);
    }
  });
});

describe('fechamento do N4 (módulos 16–25)', () => {
  it('sem vocabulário duplicado entre N5 e N4 (homônimos reais à parte)', () => {
    // Homônimos legítimos: mesma grafia em kana, sentidos diferentes.
    const HOMONYMS = new Set(['はる', 'きかい', 'は', 'に', 'きます', 'いま', 'おきます', 'はな']);
    const byJp = new Map<string, string[]>();
    for (const v of VOCABULARY_LIST) {
      byJp.set(v.jp, [...(byJp.get(v.jp) ?? []), v.id]);
    }
    const dupes = [...byJp.entries()]
      .filter(([jp, ids]) => ids.length > 1 && !HOMONYMS.has(jp))
      .map(([jp, ids]) => `${jp}: ${ids.join(', ')}`);
    expect(dupes).toEqual([]);
  });

  it('gramática de ligação/explicação está ensinada e praticada', () => {
    const text = JSON.stringify(N4_MODULES_LIST);
    for (const pattern of ['のに', 'ので', 'ても', 'かどうか', 'かもしれない', 'にくい', 'やすい', 'すぎる', 'んです', 'だし', 'ようとおもう']) {
      expect(text.includes(pattern), `padrão ${pattern} ausente da Seção 2 · N4`).toBe(true);
    }
  });

  it('leitura em kanji misto usa só kanji já apresentados e furigana em kana', () => {
    const presented = new Set(KANJI_LIST.map((k) => k.char));
    const CJK = /[㐀-鿿]/g;
    let readings = 0;
    for (const lesson of ALL_LESSONS) {
      for (const step of lesson.steps) {
        if (step.type !== 'exercise') continue;
        const ex = step.exercise;
        if (ex.type !== 'multiple-choice' || !ex.readingSegments) continue;
        readings += 1;
        for (const seg of ex.readingSegments) {
          for (const ch of seg.base.match(CJK) ?? []) {
            expect(presented.has(ch), `${ex.id} usa kanji não apresentado ${ch}`).toBe(true);
          }
          if (seg.reading) {
            expect(/^[぀-ヿー]+$/.test(seg.reading), `${ex.id} furigana não-kana`).toBe(true);
          }
        }
        expect(ex.readingTranslationPt?.length ?? 0).toBeGreaterThan(0);
      }
    }
    expect(readings).toBeGreaterThanOrEqual(15);
  });

  it('módulo final tem leitura/listening cronometrados e simulado por seções', () => {
    const finalModule = N4_MODULES_LIST[N4_MODULES_LIST.length - 1];
    expect(finalModule.number).toBe(25);
    for (const lesson of finalModule.lessons) {
      expect(lesson.exam, `${lesson.id} sem metadados de simulado`).toBeDefined();
    }
    const exercises = finalModule.lessons.flatMap((l) =>
      l.steps.filter((s) => s.type === 'exercise').map((s) => (s.type === 'exercise' ? s.exercise : null))
    ).filter((e): e is NonNullable<typeof e> => e !== null);
    const timed = exercises.filter((e) => 'timeLimitSec' in e && e.timeLimitSec);
    const once = exercises.filter((e) => 'audioOnce' in e && e.audioOnce);
    // Shadowing é produção oral guiada, sem cronômetro; o resto é cronometrado.
    expect(timed.length).toBe(exercises.filter((e) => e.type !== 'shadowing').length);
    expect(once.length).toBeGreaterThanOrEqual(8);
    const sections = new Set(
      exercises.map((e) => ('examSection' in e ? e.examSection : undefined)).filter(Boolean)
    );
    expect([...sections].sort()).toEqual(['Escuta', 'Gramática', 'Leitura', 'Vocabulário']);
  });

  it('cue de comprimento: correta não é sistematicamente a mais longa nos módulos novos', () => {
    let total = 0;
    let longest = 0;
    for (const mod of N4_MODULES_LIST.filter((m) => m.number >= 16)) {
      for (const lesson of mod.lessons) {
        for (const step of lesson.steps) {
          if (step.type !== 'exercise') continue;
          const ex = step.exercise;
          if (ex.type !== 'multiple-choice' && ex.type !== 'audio-listen') continue;
          total += 1;
          const lens = ex.options.map((o) => o.label.length);
          const correct = ex.options.findIndex((o) => o.isCorrect);
          if (lens[correct] === Math.max(...lens) && lens.filter((l) => l === Math.max(...lens)).length === 1) {
            longest += 1;
          }
        }
      }
    }
    // Chance com 4 opções seria 25%; tolerância para 40%.
    expect(longest / total).toBeLessThan(0.4);
  });
});

describe('documentação alinhada com o código', () => {
  it('README e mapas citam as contagens reais (módulos/lições/exercícios/cartões/kanji)', async () => {
    const { readFileSync } = await import('node:fs');
    const { join } = await import('node:path');
    const read = (file: string) =>
      readFileSync(join(process.cwd(), file), 'utf8').replace(/\s+/g, ' ');
    const fmt = (n: number) => n.toLocaleString('pt-BR');
    const countExercises = (mods: typeof MODULES_LIST) =>
      mods.reduce(
        (total, mod) =>
          total +
          mod.lessons.reduce(
            (acc, lesson) => acc + lesson.steps.filter((s) => s.type === 'exercise').length,
            0
          ),
        0
      );
    const n5Exercises = countExercises(N5_MODULES_LIST);
    const n4Exercises = countExercises(N4_MODULES_LIST);
    const readme = read('README.md');
    const mapaN5 = read('docs/mapa-n5.md');
    const mapaN4 = read('docs/mapa-n4.md');

    // Totais do curso básico no README e no mapa do N4.
    for (const doc of [readme, mapaN4]) {
      expect(doc).toContain(`${MODULES_LIST.length} módulos`);
      expect(doc).toContain(`${ALL_LESSONS.length} lições`);
      expect(doc).toContain(fmt(n5Exercises + n4Exercises));
      expect(doc).toContain(fmt(VOCABULARY_LIST.length));
      expect(doc).toContain(`${KANJI_LIST.length} kanji`);
    }
    // Seção 1 · N5 no mapa próprio.
    expect(mapaN5).toContain(`${N5_MODULES_LIST.length} módulos`);
    expect(mapaN5).toContain(`${N5_LESSONS.length} lições`);
    expect(mapaN5).toContain(fmt(n5Exercises));
    // O simulado do app tem quatro categorias de prática; a prova real
    // do N4 tem três seções — a documentação não pode confundir os dois.
    for (const doc of [readme, mapaN4]) {
      expect(doc).not.toContain('quatro seções da prova');
      expect(doc).toContain('três seções');
    }
  });

  it('tempos estimados calibrados pela carga real da lição', () => {
    // Fórmula documentada em docs/tempos.md: base + teoria + exemplos +
    // vocabulário/kana novos + exercícios por tipo. Tolerância de 1 min
    // para arredondamento editorial; fora disso, recalibrar.
    const weights: Record<string, number> = {
      'multiple-choice': 0.8,
      'audio-listen': 1.0,
      'block-builder': 1.2,
      typing: 1.5,
      shadowing: 1.5,
    };
    for (const lesson of ALL_LESSONS) {
      let minutes = 1;
      for (const step of lesson.steps) {
        if (step.type === 'theory') {
          minutes += step.paragraphs.join(' ').length / 1000;
          minutes += (step.tipBox?.text.length ?? 0) / 1000;
          minutes += (step.examples?.length ?? 0) * 0.3;
        } else if (step.type === 'vocab-intro') minutes += step.vocabIds.length * 0.5;
        else if (step.type === 'kana-intro') minutes += step.kanaIds.length * 0.5;
        else if (step.type === 'exercise') minutes += weights[step.exercise.type] ?? 1;
      }
      const expected = Math.max(5, Math.round(minutes));
      expect(
        Math.abs(lesson.estimatedMinutes - expected),
        `${lesson.id}: estimado ${lesson.estimatedMinutes} min, fórmula ${expected} min`
      ).toBeLessThanOrEqual(1);
    }
  });
});
