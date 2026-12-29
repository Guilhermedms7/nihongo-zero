export type KanaSystem = 'hiragana' | 'katakana';

/**
 * - 'always': romaji sempre visível.
 * - 'smart' (padrão para novos usuários): romaji some quando todos os kana
 *   do trecho já foram dominados; clique em "ver romaji" revela.
 * - 'never': romaji nunca aparece automaticamente; só pelo "ver romaji".
 */
export type RomajiMode = 'always' | 'smart' | 'never';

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

/** Trecho de texto em kanji misto com leitura opcional (furigana revelável). */
export interface FuriganaSegment {
  /** Texto como o japonês real escreve (kanji + kana). Nunca vai para o áudio. */
  base: string;
  /** Leitura em kana do trecho; ausente = trecho já em kana/pontuação. */
  reading?: string;
}

/** Campos de condições de prova (listening cronometrado / simulado). */
export interface ExamConditions {
  /** Segundos para responder; ao zerar, conta como erro e libera a revisão. */
  timeLimitSec?: number;
  /** Áudio toca uma única vez (como no JLPT), sem botão de repetir. */
  audioOnce?: boolean;
  /** Seção do simulado (ex.: 'Vocabulário', 'Gramática', 'Leitura', 'Escuta'). */
  examSection?: string;
}

export type Exercise =
  | ({
      id: string;
      type: 'multiple-choice';
      prompt: string;
      highlightJp?: string;
      highlightRomaji?: string;
      audioText?: string;
      /**
       * Leitura em kanji misto: texto cotidiano como o japonês real escreve,
       * com furigana oculto por padrão e revelável por clique. O áudio, se
       * houver, usa audioText em kana (kanji nunca vai para o TTS).
       */
      readingSegments?: FuriganaSegment[];
      /** Tradução do texto de leitura, revelável só depois de responder. */
      readingTranslationPt?: string;
      options: ChoiceOption[];
      explanation: string;
    } & ExamConditions)
  | ({
      id: string;
      type: 'audio-listen';
      prompt: string;
      audioText: string;
      audioRomajiHint?: string;
      options: ChoiceOption[];
      explanation: string;
    } & ExamConditions)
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
    }
  | {
      /**
       * Exercício de PRODUÇÃO por digitação: o aluno escreve a resposta
       * (em kana ou romaji) em vez de escolher entre opções.
       *
       * Exemplo para quem escreve conteúdo:
       * {
       *   id: 'ex-digitar-obrigado',
       *   type: 'typing',
       *   prompt: 'Como se diz "obrigado(a)" em japonês? Digite em kana ou romaji.',
       *   acceptedAnswers: ['ありがとう', 'arigatou'],
       *   answerJp: 'ありがとう',
       *   answerRomaji: 'arigatou',
       *   answerPt: 'obrigado(a)',
       *   hint: 'Começa com あ (a) e termina com o som longo "tou".',
       *   explanation: 'ありがとう (arigatou) é o "obrigado" do dia a dia...',
       * }
       *
       * Correção (src/lib/typing.ts): ignora maiúsculas, espaços, pontuação,
       * macrons, katakana↔hiragana e variantes de IME (shi/si, chi/ti...).
       * Vogal longa errada NÃO é perdoada (arigato ≠ arigatou): se quiser
       * aceitar outra forma, liste-a explicitamente em acceptedAnswers.
       * XP/progresso: iguais aos demais exercícios (onSolved libera o passo).
       */
      id: string;
      type: 'typing';
      prompt: string; // Enunciado em PT-BR
      /** Estímulo opcional em japonês (ex.: completar/diálogo). Não entregue a resposta aqui. */
      promptJp?: string;
      promptRomaji?: string;
      /** Todas as formas aceitas, em kana e/ou romaji. Inclua pelo menos a forma em kana e a em romaji. */
      acceptedAnswers: string[];
      /** Forma canônica mostrada no feedback de acerto/revelação. */
      answerJp: string;
      answerRomaji: string;
      answerPt?: string;
      /** Dica opcional, revelável por botão (não aparece de cara). */
      hint?: string;
      explanation: string;
    }
  | {
      /**
       * SHADOWING (produção oral guiada): o aluno ouve a frase (lenta e
       * normal), repete em voz alta imitando ritmo e entonação, revela o
       * texto e se autoavalia. Não há correção automática de fala — o
       * feedback é a comparação honesta com o modelo.
       */
      id: string;
      type: 'shadowing';
      prompt: string;
      /** Frase-modelo em kana (áudio e revelação). */
      phraseJp: string;
      phraseRomaji: string;
      phrasePt: string;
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
  /**
   * Lição em formato de simulado: ao concluir, o player mostra o placar da
   * primeira tentativa por seção e o tempo declarado. Não é nota oficial.
   */
  exam?: {
    title: string;
    /** Tempo total declarado/sugerido da lição, em minutos. */
    minutes: number;
    note: string;
  };
}

export type ModuleUnit = 'n5' | 'n4';

export interface Module {
  /**
   * Ids (progresso salvo depende deles — nunca renomear):
   * - N5 (legado): módulo 'mod-<n>', lições 'm<n>-l<k>', diálogo 'diag-mod-<n>'.
   * - N4: módulo 'mod-n4-<n>', lições 'n4-m<n>-l<k>', diálogo 'dlg-n4-m<n>'.
   * O prefixo da unidade evita colisão, já que `number` recomeça do 1 no N4.
   */
  id: string;
  /** Número DENTRO da unidade (N5: 1–33; N4: recomeça do 1). Não é único global. */
  number: number;
  /** Unidade do módulo. Ausente = 'n5' (compatível com os 33 módulos legados). */
  unit?: ModuleUnit;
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
  /** True quando o modo foi escolhido pelo usuário (migração do padrão antigo). */
  romajiModeChosen?: boolean;
  theme: ThemeMode;
  reviewedFlashcardsCount: number;
  /** Estado SRS por id de flashcard (ex.: 'fc-kana-h-a', 'fc-vocab-v-eki'). */
  srsCards: Record<string, SrsCardState>;
  /** Meta diária de revisões de flashcards. */
  dailyReviewGoal: number;
  /** Revisões feitas hoje (para a meta diária). */
  reviewsToday: { date: string; count: number } | null;
  /**
   * Cartões NOVOS apresentados hoje (para o teto diário de cartões novos).
   * Opcional para não quebrar progresso salvo antes deste campo existir.
   */
  newCardsToday?: { date: string; count: number } | null;
}
