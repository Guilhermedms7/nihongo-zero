import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { QuizExercise } from './QuizExercise';
import { ProgressProvider } from '../context/ProgressContext';
import { ChoiceOption } from '../types';

afterEach(cleanup);
beforeEach(() => localStorage.clear());

const options: ChoiceOption[] = [
  { id: 'a', label: 'ねこ', jp: 'ねこ', romaji: 'neko', isCorrect: true, feedback: 'Isso!' },
  { id: 'b', label: 'いぬ', jp: 'いぬ', romaji: 'inu', isCorrect: false, feedback: 'Esse é cachorro.' },
  { id: 'c', label: 'とり', jp: 'とり', romaji: 'tori', isCorrect: false, feedback: 'Esse é pássaro.' },
];

function renderQuiz(mode: 'multiple-choice' | 'audio-listen', onSolved = vi.fn()) {
  render(
    <ProgressProvider>
      <QuizExercise
        exerciseId="ex-teste"
        mode={mode}
        prompt="Qual é o gato?"
        audioText={mode === 'audio-listen' ? 'ねこ' : undefined}
        options={options}
        explanation="EXPLICACAO-SECRETA: neko é gato."
        onSolved={onSolved}
      />
    </ProgressProvider>
  );
  return onSolved;
}

describe('QuizExercise feedback/XP/escuta', () => {
  it('explanation não aparece no 1º erro, aparece no 2º e no acerto', () => {
    const onSolved = renderQuiz('multiple-choice');
    fireEvent.click(screen.getByRole('button', { name: /いぬ/ }));
    expect(screen.queryByText(/EXPLICACAO-SECRETA/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /とり/ }));
    expect(screen.getByText(/EXPLICACAO-SECRETA/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ねこ/ }));
    expect(onSolved).toHaveBeenCalledWith(2);
  });

  it('acerto de primeira reporta zero erros', () => {
    const onSolved = renderQuiz('multiple-choice');
    fireEvent.click(screen.getByRole('button', { name: /ねこ/ }));
    expect(onSolved).toHaveBeenCalledWith(0);
    expect(screen.getByText(/EXPLICACAO-SECRETA/)).toBeInTheDocument();
  });

  it('escuta não mostra romaji das opções antes de resolver', () => {
    renderQuiz('audio-listen');
    expect(screen.queryByText('neko')).not.toBeInTheDocument();
    expect(screen.queryByText('inu')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ねこ/ }));
    expect(screen.getByText('neko')).toBeInTheDocument();
  });
});
