import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { JapaneseText } from './JapaneseText';
import { ProgressProvider } from '../context/ProgressContext';

afterEach(cleanup);
beforeEach(() => localStorage.clear());

function renderWithMode(romajiMode: string, masteredKana: string[] = ['あ']) {
  localStorage.setItem(
    'nihongo_zero_progress_v1',
    JSON.stringify({ completedLessons: [], masteredKana, romajiMode, romajiModeChosen: true })
  );
  return render(
    <ProgressProvider>
      <JapaneseText jp="あ" romaji="a" />
    </ProgressProvider>
  );
}

describe('JapaneseText / modos de romaji', () => {
  it("'always' mostra o romaji direto", () => {
    renderWithMode('always');
    expect(screen.getByText('a')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /ver romaji/i })).not.toBeInTheDocument();
  });

  it("'smart' oculta kana dominado e revela no clique", () => {
    renderWithMode('smart');
    expect(screen.queryByText('a')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ver romaji/i }));
    expect(screen.getByText('a')).toBeInTheDocument();
  });

  it("'smart' mostra romaji de kana ainda não dominado", () => {
    renderWithMode('smart', []);
    expect(screen.getByText('a')).toBeInTheDocument();
  });

  it("'never' nunca mostra automaticamente, nem sem dominar; clique revela", () => {
    renderWithMode('never', []);
    expect(screen.queryByText('a')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ver romaji/i }));
    expect(screen.getByText('a')).toBeInTheDocument();
  });
});
