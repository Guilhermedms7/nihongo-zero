import { Module, Lesson } from '../types';
import { MODULE_1 } from './modules/module1';
import { MODULE_2 } from './modules/module2';
import { MODULE_3 } from './modules/module3';
import { MODULE_4 } from './modules/module4';
import { MODULE_5 } from './modules/module5';
import { MODULE_6 } from './modules/module6';
import { MODULE_7 } from './modules/module7';
import { MODULE_8 } from './modules/module8';
import { MODULE_9 } from './modules/module9';
import { MODULE_10 } from './modules/module10';
import { MODULE_11 } from './modules/module11';
import { MODULE_12 } from './modules/module12';
import { MODULE_13 } from './modules/module13';
import { MODULE_14 } from './modules/module14';
import { MODULE_15 } from './modules/module15';
import { MODULE_16 } from './modules/module16';
import { MODULE_17 } from './modules/module17';
import { MODULE_18 } from './modules/module18';
import { MODULE_19 } from './modules/module19';
import { MODULE_20 } from './modules/module20';
import { MODULE_21 } from './modules/module21';
import { MODULE_22 } from './modules/module22';
import { MODULE_23 } from './modules/module23';
import { MODULE_24 } from './modules/module24';
import { MODULE_25 } from './modules/module25';
import { MODULE_26 } from './modules/module26';
import { MODULE_27 } from './modules/module27';
import { MODULE_28 } from './modules/module28';
import { MODULE_29 } from './modules/module29';
import { MODULE_30 } from './modules/module30';
import { MODULE_31 } from './modules/module31';
import { MODULE_32 } from './modules/module32';
import { MODULE_33 } from './modules/module33';
import { MODULE_34 } from './modules/module34';
import { MODULE_35 } from './modules/module35';
import { MODULE_36 } from './modules/module36';
import { N4_MODULE_1 } from './modules/n4module1';
import { N4_MODULE_2 } from './modules/n4module2';
import { N4_MODULE_3 } from './modules/n4module3';
import { N4_MODULE_4 } from './modules/n4module4';
import { N4_MODULE_5 } from './modules/n4module5';
import { N4_MODULE_6 } from './modules/n4module6';
import { N4_MODULE_7 } from './modules/n4module7';
import { N4_MODULE_8 } from './modules/n4module8';
import { N4_MODULE_9 } from './modules/n4module9';
import { N4_MODULE_10 } from './modules/n4module10';
import { N4_MODULE_11 } from './modules/n4module11';
import { N4_MODULE_12 } from './modules/n4module12';
import { N4_MODULE_13 } from './modules/n4module13';
import { N4_MODULE_14 } from './modules/n4module14';
import { N4_MODULE_15 } from './modules/n4module15';
import { N4_MODULE_16 } from './modules/n4module16';
import { N4_MODULE_17 } from './modules/n4module17';
import { N4_MODULE_18 } from './modules/n4module18';
import { N4_MODULE_19 } from './modules/n4module19';
import { N4_MODULE_20 } from './modules/n4module20';
import { N4_MODULE_21 } from './modules/n4module21';
import { N4_MODULE_22 } from './modules/n4module22';
import { N4_MODULE_23 } from './modules/n4module23';
import { N4_MODULE_24 } from './modules/n4module24';
import { N4_MODULE_25 } from './modules/n4module25';

export const N5_MODULES_LIST: Module[] = [
  MODULE_1,
  MODULE_2,
  MODULE_3,
  MODULE_4,
  MODULE_5,
  MODULE_6,
  MODULE_7,
  MODULE_8,
  MODULE_9,
  MODULE_10,
  MODULE_11,
  MODULE_12,
  MODULE_13,
  MODULE_14,
  MODULE_15,
  MODULE_16,
  MODULE_17,
  MODULE_18,
  MODULE_19,
  MODULE_20,
  MODULE_21,
  MODULE_22,
  MODULE_23,
  MODULE_24,
  MODULE_25,
  MODULE_26,
  MODULE_27,
  MODULE_28,
  MODULE_29,
  MODULE_30,
  MODULE_31,
  MODULE_32,
  MODULE_33,
  MODULE_34,
  MODULE_35,
  MODULE_36,
];

/**
 * Seção 2 · N4: módulos numerados do 1 dentro da seção (unit: 'n4',
 * ids 'mod-n4-<n>' / 'n4-m<n>-l<k>' / 'dlg-n4-m<n>').
 */
export const N4_MODULES_LIST: Module[] = [
  N4_MODULE_1,
  N4_MODULE_2,
  N4_MODULE_3,
  N4_MODULE_4,
  N4_MODULE_5,
  N4_MODULE_6,
  N4_MODULE_7,
  N4_MODULE_8,
  N4_MODULE_9,
  N4_MODULE_10,
  N4_MODULE_11,
  N4_MODULE_12,
  N4_MODULE_13,
  N4_MODULE_14,
  N4_MODULE_15,
  N4_MODULE_16,
  N4_MODULE_17,
  N4_MODULE_18,
  N4_MODULE_19,
  N4_MODULE_20,
  N4_MODULE_21,
  N4_MODULE_22,
  N4_MODULE_23,
  N4_MODULE_24,
  N4_MODULE_25,
];

/** Trilha completa, em ordem de estudo: N5 inteiro, depois N4. */
export const MODULES_LIST: Module[] = [...N5_MODULES_LIST, ...N4_MODULES_LIST];

export const N5_LESSONS: Lesson[] = N5_MODULES_LIST.flatMap((m) => m.lessons);
export const N4_LESSONS: Lesson[] = N4_MODULES_LIST.flatMap((m) => m.lessons);

export const ALL_LESSONS: Lesson[] = MODULES_LIST.flatMap((m) => m.lessons);

/** Unidade de um módulo ('n5' quando o campo está ausente, caso legado). */
export const moduleUnit = (mod: Module): 'n5' | 'n4' => mod.unit ?? 'n5';

/** Rótulo da seção para selos/cabeçalhos: 'Seção 1 · N5' | 'Seção 2 · N4'. */
export const moduleUnitLabel = (mod: Module): string =>
  moduleUnit(mod) === 'n4' ? 'Seção 2 · N4' : 'Seção 1 · N5';

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(
  ALL_LESSONS.map((l) => [l.id, l])
);

export const MODULE_BY_ID: Record<string, Module> = Object.fromEntries(
  MODULES_LIST.map((m) => [m.id, m])
);
