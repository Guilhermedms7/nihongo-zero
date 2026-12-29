import { VocabularyItem } from '../types';
import { VOCABULARY_N5_1 } from './vocabularyN5Data1';
import { VOCABULARY_N5_2 } from './vocabularyN5Data2';
import { VOCABULARY_N5_3 } from './vocabularyN5Data3';
import { VOCABULARY_N5_4 } from './vocabularyN5Data4';
import { VOCABULARY_N4_1 } from './vocabularyN4Data1';
import { VOCABULARY_N4_2 } from './vocabularyN4Data2';
import { VOCABULARY_N4_3 } from './vocabularyN4Data3';
import { VOCABULARY_N4_4 } from './vocabularyN4Data4';

export const VOCABULARY_LIST: VocabularyItem[] = [
  ...VOCABULARY_N5_1,
  ...VOCABULARY_N5_2,
  ...VOCABULARY_N5_3,
  ...VOCABULARY_N5_4,
  // ===== Seção 2 · N4 (arquivos vocabularyN4Data*.ts) =====
  ...VOCABULARY_N4_1,
  ...VOCABULARY_N4_2,
  ...VOCABULARY_N4_3,
  ...VOCABULARY_N4_4,
];

export const VOCAB_BY_ID: Record<string, VocabularyItem> = Object.fromEntries(
  VOCABULARY_LIST.map((v) => [v.id, v])
);
