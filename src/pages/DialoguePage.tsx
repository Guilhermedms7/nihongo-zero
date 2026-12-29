import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Trophy,
  Languages,
} from 'lucide-react';
import { MODULE_BY_ID, MODULES_LIST, moduleUnit, moduleUnitLabel } from '../data/modulesData';
import { DialogueChoice } from '../types';
import { useProgress } from '../context/ProgressContext';
import { AudioButtons } from '../components/AudioButtons';
import { JapaneseText } from '../components/JapaneseText';
import { ttsService } from '../services/ttsService';
import { createSessionSeed, seededShuffle } from '../lib/shuffle';

interface CompletedTurn {
  exchangeId: string;
  chosen: DialogueChoice;
}

export const DialoguePage: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const { completeDialogue } = useProgress();

  const moduleObj = moduleId ? MODULE_BY_ID[moduleId] : undefined;
  const dialogue = moduleObj?.miniDialogue;

  const [turnIndex, setTurnIndex] = useState(0);
  const [history, setHistory] = useState<CompletedTurn[]>([]);
  const [selectedWrongChoice, setSelectedWrongChoice] = useState<DialogueChoice | null>(null);
  // Tradução nasce OCULTA: primeiro tente entender em japonês; o botão
  // "Mostrar Tradução no Chat" revela quando o aluno quiser conferir.
  const [showTranslations, setShowTranslations] = useState(false);
  // Seed por entrada no diálogo: ordem das respostas estável ao errar,
  // diferente numa próxima visita (a correta nem sempre é a 1ª).
  const [sessionSeed] = useState(createSessionSeed);
  const [xpEarned, setXpEarned] = useState<number | null>(null);
  const [mistakeCount, setMistakeCount] = useState(0);

  useEffect(() => {
    setTurnIndex(0);
    setHistory([]);
    setSelectedWrongChoice(null);
    setShowTranslations(false);
    setXpEarned(null);
    setMistakeCount(0);
    if (dialogue?.exchanges[0]) {
      const timer = window.setTimeout(() => {
        ttsService.speak(dialogue.exchanges[0].npcJp, 1.0);
      }, 300);
      return () => window.clearTimeout(timer);
    }
  }, [moduleId, dialogue]);

  const currentExchange = dialogue?.exchanges[turnIndex];

  if (!moduleObj || !dialogue) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-lg font-bold">Diálogo não encontrado.</p>
        <Link
          to="/"
          className="nz-btn-primary px-4 py-2 text-sm"
        >
          <ArrowLeft size={16} /> Voltar para a Trilha
        </Link>
      </div>
    );
  }

  const handleChoose = (choice: DialogueChoice) => {
    if (!choice.isCorrect) {
      ttsService.speak(choice.jp, 1.0);
      if (selectedWrongChoice?.id !== choice.id) setMistakeCount((n) => n + 1);
      setSelectedWrongChoice(choice);
      return;
    }

    setSelectedWrongChoice(null);
    const nextHistory = [...history, { exchangeId: currentExchange!.id, chosen: choice }];
    setHistory(nextHistory);

    if (turnIndex + 1 < dialogue.exchanges.length) {
      const nextExchange = dialogue.exchanges[turnIndex + 1];
      ttsService.playSequence([choice.jp, nextExchange.npcJp], 1.0);
      setTurnIndex((prev) => prev + 1);
    } else {
      ttsService.speak(choice.jp, 1.0);
      const res = completeDialogue(dialogue.id, mistakeCount);
      setXpEarned(res.xpGained);
    }
  };

  // Próximo pela posição na trilha (N5→N4): `number` recomeça do 1 no N4,
  // então buscar por number+1 pegaria o módulo errado de outra unidade.
  const nextModule = MODULES_LIST[MODULES_LIST.findIndex((m) => m.id === moduleObj.id) + 1];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/trilha/${moduleUnit(moduleObj)}`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold nz-text-2 hover:text-[var(--nz-accent-text)]"
        >
          <ArrowLeft size={16} />
          <span>Voltar para a Trilha</span>
        </Link>

        <button
          type="button"
          onClick={() => setShowTranslations((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--nz-card)] border border-[var(--nz-border)] text-xs font-semibold nz-text-2"
        >
          <Languages size={14} />
          <span>{showTranslations ? 'Ocultar Tradução no Chat' : 'Mostrar Tradução no Chat'}</span>
        </button>
      </div>

      {/* Contexto da Conversa */}
      <div className="nz-hero p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--nz-accent-text)] mb-1">
          <MessageCircle size={15} />
          <span>
            Mini-Diálogo Interativo • {moduleUnitLabel(moduleObj)} • Módulo{' '}
            {moduleObj.number}
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold">{dialogue.title}</h1>
        <p className="text-xs sm:text-sm nz-text-2 mt-1">{dialogue.settingDescription}</p>
      </div>

      {/* Janela de Chat */}
      <div className="nz-card p-4 sm:p-6 shadow-sm space-y-5">
        {/* Turnos já concluídos */}
        {history.map((turn) => {
          const ex = dialogue.exchanges.find((e) => e.id === turn.exchangeId);
          if (!ex) return null;
          return (
            <div key={turn.exchangeId} className="space-y-4">
              {/* Balão do NPC */}
              <div className="flex items-start gap-3 max-w-[90%]">
                <div className="w-10 h-10 rounded-2xl bg-[var(--nz-accent-soft)] border border-[var(--nz-accent-border)] flex items-center justify-center text-xl shrink-0">
                  {ex.speakerAvatar}
                </div>
                <div className="rounded-2xl rounded-tl-sm nz-inner p-4 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-[var(--nz-accent-text)]">
                      {ex.speakerName}
                    </span>
                    <AudioButtons text={ex.npcJp} size="sm" />
                  </div>
                  <JapaneseText
                    jp={ex.npcJp}
                    romaji={ex.npcRomaji}
                    pt={showTranslations ? ex.npcPt : undefined}
                    size="md"
                  />
                </div>
              </div>

              {/* Balão do Aluno */}
              <div className="flex flex-col items-end">
                <div className="max-w-[90%] rounded-2xl rounded-tr-sm bg-[var(--nz-accent-soft)] border border-[var(--nz-accent-border)] p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--nz-accent-text)]">
                      Você respondeu
                    </span>
                    <CheckCircle2 size={15} className="text-emerald-300" />
                  </div>
                  <JapaneseText
                    jp={turn.chosen.jp}
                    romaji={turn.chosen.romaji}
                    pt={showTranslations ? turn.chosen.pt : undefined}
                    size="md"
                    tone="inverted"
                  />
                </div>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1.5 px-1">
                  ✨ {turn.chosen.feedback}
                </span>
              </div>
            </div>
          );
        })}

        {/* Turno Ativo (se ainda não concluiu tudo) */}
        {xpEarned === null && currentExchange && (
          <div className="space-y-5 pt-2">
            {/* Fala Atual do NPC */}
            <div className="flex items-start gap-3 max-w-[92%]">
              <div className="w-10 h-10 rounded-2xl bg-[var(--nz-accent-soft)] border border-[var(--nz-accent-border)] flex items-center justify-center text-xl shrink-0">
                {currentExchange.speakerAvatar}
              </div>
              <div className="rounded-2xl rounded-tl-sm nz-inner p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[var(--nz-accent-text)]">
                    {currentExchange.speakerName}
                  </span>
                  <AudioButtons text={currentExchange.npcJp} size="sm" />
                </div>
                <JapaneseText
                  jp={currentExchange.npcJp}
                  romaji={currentExchange.npcRomaji}
                  pt={showTranslations ? currentExchange.npcPt : undefined}
                  size="md"
                />
              </div>
            </div>

            {/* Opções de Resposta do Aluno */}
            <div className="border-t border-[var(--nz-border)] pt-4 space-y-3">
              <p className="text-xs sm:text-sm font-bold nz-text-2">
                🎯 Sua vez: {currentExchange.promptPt}
              </p>

              <div className="grid grid-cols-1 gap-3">
                {seededShuffle(
                  currentExchange.choices,
                  `${sessionSeed}:${currentExchange.id}`
                ).map((choice) => {
                  const isWrongSelected = selectedWrongChoice?.id === choice.id;
                  return (
                    <div
                      key={choice.id}
                      role="button"
                      tabIndex={0}
                      aria-label={choice.jp}
                      onClick={() => handleChoose(choice)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleChoose(choice);
                        }
                      }}
                      className={`cursor-pointer text-left p-4 rounded-2xl border-2 transition-all ${
                        isWrongSelected
                          ? 'border-[var(--nz-accent-border)] bg-[var(--nz-accent-soft)]'
                          : 'border-[var(--nz-border)] hover:border-sakura-500/40 bg-[var(--nz-inner)]'
                      }`}
                    >
                      <JapaneseText jp={choice.jp} romaji={choice.romaji} size="md" />
                    </div>
                  );
                })}
              </div>

              {selectedWrongChoice && (
                <div className="rounded-2xl bg-[var(--nz-accent-soft)] border border-[var(--nz-accent-border)] p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[var(--nz-accent-text)]">
                  <XCircle size={18} className="text-[var(--nz-accent-text)] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">{selectedWrongChoice.feedback}</p>
                    <p className="opacity-80 mt-0.5">
                      Significado do que você clicou: &ldquo;{selectedWrongChoice.pt}&rdquo;. Tente a outra resposta!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Card de Conclusão do Mini-Diálogo */}
        {xpEarned !== null && (
          <div className="mt-4 pt-6 border-t border-[var(--nz-border)] text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
              <Trophy size={32} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold ">
                Conversa Concluída! (+{xpEarned} XP)
              </h2>
              <p className="text-sm nz-text-2 mt-1">
                Você completou o desafio de conversação do {moduleUnitLabel(moduleObj)} • Módulo{' '}
              {moduleObj.number}!
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {nextModule?.lessons[0] && (
                <Link
                  to={`/licao/${nextModule.lessons[0].id}`}
                  className="nz-btn-primary px-6 py-3"
                >
                  <span>
                    Começar {moduleUnitLabel(nextModule)} • Módulo {nextModule.number}
                  </span>
                  <ArrowRight size={16} />
                </Link>
              )}
              <Link
                to={`/trilha/${moduleUnit(moduleObj)}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl nz-inner nz-text-2 font-semibold text-sm"
              >
                <span>Voltar para a Trilha</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
