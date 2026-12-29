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

export const MODULES_LIST: Module[] = [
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
];

export const ALL_LESSONS: Lesson[] = MODULES_LIST.flatMap((m) => m.lessons);

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(
  ALL_LESSONS.map((l) => [l.id, l])
);

export const MODULE_BY_ID: Record<string, Module> = Object.fromEntries(
  MODULES_LIST.map((m) => [m.id, m])
);
