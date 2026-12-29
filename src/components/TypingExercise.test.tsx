import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

afterEach(cleanup);
import { TypingExercise } from './TypingExercise';
import { ProgressProvider } from '../context/ProgressContext';

vi.mock('../services/ttsService', () => ({
  ttsService: { speak: vi.fn(), playSequence: vi.fn() },
}));

function renderExercise(onSolved = vi.fn()) {
  render(
    <ProgressProvider>
    <TypingExercise
      exerciseId="ex-teste"
      prompt='Como se diz "obrigado(a)" em japonês?'
      acceptedAnswers={['ありがとう', 'arigatou']}
      answerJp="ありがとう"
      answerRomaji="arigatou"
      answerPt="obrigado(a)"
      hint="Começa com あ."
      explanation="ありがとう é o obrigado do dia a dia."
      onSolved={onSolved}
    />
    </ProgressProvider>
  );
  return onSolved;
}

describe('TypingExercise', () => {
  it('aceita romaji com maiúsculas/espaços e chama onSolved', () => {
    const onSolved = renderExercise();
    fireEvent.change(screen.getByLabelText(/digite em kana ou romaji/i), {
      target: { value: ' ARIGATOU ' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Verificar' }));
    expect(onSolved).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/você escreveu em japonês/i)).toBeInTheDocument();
  });

  it('resposta errada mostra feedback em PT-BR e não resolve', () => {
    const onSolved = renderExercise();
    fireEvent.change(screen.getByLabelText(/digite em kana ou romaji/i), {
      target: { value: 'arigato' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Verificar' }));
    expect(onSolved).not.toHaveBeenCalled();
    expect(screen.getByText(/ainda não é essa forma/i)).toBeInTheDocument();
  });

  it('dica e resposta nascem ocultas; revelar exige digitar para resolver', () => {
    const onSolved = renderExercise();
    expect(screen.queryByText(/começa com あ/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ver dica/i }));
    expect(screen.getByText(/começa com あ/i)).toBeInTheDocument();

    const input = screen.getByLabelText(/digite em kana ou romaji/i);
    for (const wrong of ['a', 'b']) {
      fireEvent.change(input, { target: { value: wrong } });
      fireEvent.click(screen.getByRole('button', { name: 'Verificar' }));
    }
    fireEvent.click(screen.getByRole('button', { name: /mostrar resposta/i }));
    expect(screen.getByText(/digite para fixar/i)).toBeInTheDocument();
    expect(onSolved).not.toHaveBeenCalled();

    fireEvent.change(input, { target: { value: 'ありがとう' } });
    fireEvent.click(screen.getByRole('button', { name: 'Verificar' }));
    expect(onSolved).toHaveBeenCalledTimes(1);
  });
});
