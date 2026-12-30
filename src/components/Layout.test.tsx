import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './Layout';
import { ProgressProvider } from '../context/ProgressContext';

afterEach(cleanup);
beforeEach(() => {
  localStorage.clear();
});

function renderLayout() {
  render(
    <MemoryRouter initialEntries={['/']}>
      <ProgressProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<p>conteúdo</p>} />
          </Route>
        </Routes>
      </ProgressProvider>
    </MemoryRouter>
  );
}

describe('Topo mobile sem sobreposição', () => {
  it('pílulas compactas no celular: rótulos por extenso só a partir de sm', () => {
    renderLayout();
    const streak = screen.getByLabelText(/Ofensiva:/);
    const xp = screen.getByLabelText(/XP acumulados/);
    // "dias"/"XP" escondidos no mobile (ícone + número), visíveis no sm+.
    expect(within(streak).getByText('dias')).toHaveClass('hidden', 'sm:inline');
    expect(within(xp).getByText('XP')).toHaveClass('hidden', 'sm:inline');
    // Meta diária continua fora do topo estreito.
    expect(screen.getByLabelText(/Revisões de hoje:/)).toHaveClass('hidden', 'sm:inline-flex');
  });

  it('nome da marca some no celular estreito e volta a partir de 430px', () => {
    renderLayout();
    const wordmarks = screen.getAllByText(/nihongo/);
    expect(wordmarks.length).toBeGreaterThan(0);
    for (const wordmark of wordmarks) {
      expect(wordmark.closest('span.leading-tight')).toHaveClass(
        'hidden',
        'min-[430px]:block'
      );
    }
  });

  it('navegação inferior respeita a safe-area e trunca rótulos', () => {
    renderLayout();
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    expect(nav).toHaveClass('pb-[env(safe-area-inset-bottom)]');
    expect(within(nav).getByText('Flashcards')).toHaveClass('truncate');
  });
});
