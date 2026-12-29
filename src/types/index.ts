export type KanaSystem = 'hiragana' | 'katakana';

export type RomajiMode = 'always' | 'smart';

export type ThemeMode = 'light' | 'dark';

export interface KanaCharacter {
  id: string; // ex: 'h-a', 'k-ko'
  char: string; // ex: 'あ', 'コ'
  romaji: string; // ex: 'a', 'ko'
  soundPt: string; // ex: 'A aberto (como em "casa")'
  system: KanaSystem;
  row: string; // ex: 'vogais', 'k', 's', 't', 'n', 'h', 'm', 'y', 'r', 'w'
  mnemonic: string; // Dica visual criativa em português
  exampleWord: {
    jp: string;
    romaji: string;
    pt: string;
  };
}

export interface VocabularyItem {
  id: string;
  jp: string;
  romaji: string;
  pt: string;
  category: 'cumprimento' | 'pronome' | 'particula' | 'katakana' | 'numero' | 'verbo' | 'substantivo' | 'expressao' | 'lugar' | 'transporte' | 'adjetivo' | 'tempo' | 'posicao' | 'familia' | 'clima' | 'dinheiro' | 'trabalho';
  moduleId: string;
  lessonId: string;
  note?: string;
}

export interface PhraseToken {
  id: string;
  jp: string;
  romaji: string;
  ptHint?: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  jp?: string;
  romaji?: string;
  isCorrect: boolean;
  feedback: string; // Explicação acolhedora em português do porquê está certo ou errado
}

export type Exercise =
  | {
      id: string;
      type: 'multiple-choice';
      prompt: string;
      highlightJp?: string;
      highlightRomaji?: string;
      audioText?: string;
      options: ChoiceOption[];
      explanation: string;
    }
  | {
      id: string;
      type: 'audio-listen';
      prompt: string;
      audioText: string;
      audioRomajiHint?: string;
      options: ChoiceOption[];
      explanation: string;
    }
  | {
      id: string;
      type: 'block-builder';
      promptPt: string; // Frase em português, ex: "Café, por favor."
      contextTip?: string; // Dica leve sobre a ordem japonesa (Lego)
      availableBlocks: PhraseToken[]; // Blocos embaralhados/disponíveis (inclui distratores opcionais)
      correctOrderIds: string[]; // Sequência exata de IDs dos blocos
      fullJp: string;
      fullRomaji: string;
      explanation: string;
    };

export type Step =
  | {
      id: string;
      type: 'theory';
      title: string;
      subtitle?: string;
      paragraphs: string[];
      tipBox?: {
        title: string;
        text: string;
      };
      examples?: {
        jp: string;
        romaji: string;
        pt: string;
        literalPt?: string;
      }[];
    }
  | {
      id: string;
      type: 'kana-intro';
      title: string;
      introText: string;
      kanaIds: string[]; // Referência aos IDs em KanaCharacter
    }
  | {
      id: string;
      type: 'vocab-intro';
      title: string;
      introText: string;
      vocabIds: string[]; // Referência aos IDs em VocabularyItem
    }
  | {
      id: string;
      type: 'exercise';
      title: string;
      exercise: Exercise;
    };

export interface DialogueChoice {
  id: string;
  jp: string;
  romaji: string;
  pt: string;
  isCorrect: boolean;
  feedback: string;
}

export interface DialogueExchange {
  id: string;
  speakerName: string;
  speakerAvatar: string; // Emoji amigável
  npcJp: string;
  npcRomaji: string;
  npcPt: string;
  promptPt: string; // O que o aluno deve responder na situação
  choices: DialogueChoice[];
}

export interface MiniDialogue {
  id: string;
  title: string;
  settingDescription: string;
  exchanges: DialogueExchange[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  xpReward: number;
  unlockedKanaIds: string[];
  unlockedVocabIds: string[];
  steps: Step[];
}

export interface Module {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: 'Sparkles' | 'Puzzle' | 'Coffee' | 'Compass' | 'MapPin' | 'Clock' | 'Home' | 'Hand' | 'Heart' | 'Sun' | 'HeartPulse' | 'ShoppingBag' | 'Coins' | 'Briefcase' | 'ListChecks' | 'Camera' | 'Ban' | 'Gift' | 'Plane' | 'GraduationCap' | 'Scale' | 'Hourglass' | 'BookOpen' | 'UtensilsCrossed' | 'Trees' | 'TrainFront' | 'ShoppingCart' | 'Dumbbell' | 'Palette' | 'Globe' | 'Users' | 'CalendarDays';
  accentColor: 'sakura' | 'indigo' | 'amber' | 'emerald' | 'sky' | 'violet' | 'teal' | 'rose' | 'fuchsia' | 'orange' | 'red' | 'lime' | 'cyan' | 'blue' | 'purple' | 'pink' | 'yellow' | 'stone' | 'green' | 'slate';
  lessons: Lesson[];
  miniDialogue: MiniDialogue;
}

export type ReviewGrade = 'again' | 'hard' | 'good' | 'easy';

export interface SrsCardState {
  /** Intervalo atual até a próxima revisão, em dias (0 = revisar hoje de novo). */
  intervalDays: number;
  /** Fator de facilidade estilo SM-2 (mínimo 1.3). */
  ease: number;
  repetitions: number;
  lapses: number;
  /** Data local YYYY-MM-DD em que o cartão vence. */
  dueDate: string;
  lastReviewedDate: string | null;
}

export interface UserProgress {
  version: number;
  completedLessons: string[]; // IDs das lições concluídas
  completedDialogues: string[]; // IDs dos mini-diálogos de módulo concluídos
  masteredKana: string[]; // Caracteres Kana desbloqueados/dominados (ex: ['あ', 'い'])
  unlockedVocab: string[]; // IDs de VocabularyItem desbloqueados
  xp: number;
  streakDays: number;
  lastStudyDate: string | null; // YYYY-MM-DD no fuso local
  romajiMode: RomajiMode;
  theme: ThemeMode;
  reviewedFlashcardsCount: number;
  /** Estado SRS por id de flashcard (ex.: 'fc-kana-h-a', 'fc-vocab-v-eki'). */
  srsCards: Record<string, SrsCardState>;
  /** Meta diária de revisões de flashcards. */
  dailyReviewGoal: number;
  /** Revisões feitas hoje (para a meta diária). */
  reviewsToday: { date: string; count: number } | null;
}
