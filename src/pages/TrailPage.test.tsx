import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { TrailPage } from './TrailPage';
import { ProgressProvider } from '../context/ProgressContext';
import { ALL_LESSONS, N4_MODULES_LIST, N5_MODULES_LIST } from '../data/modulesData';

afterEach(cleanup);
beforeEach(() => {
  localStorage.clear();
  // jsdom não implementa scrollIntoView; a navegação por abas o chama.
  Element.prototype.scrollIntoView = vi.fn();
});

function renderTrail(completedLessons: string[] = []) {
  if (completedLessons.length > 0) {
    localStorage.setItem(
      'nihongo_zero_progress_v1',
      JSON.stringify({ completedLessons, masteredKana: [] })
    );
  }
  render(
    <MemoryRouter>
      <ProgressProvider>
        <TrailPage />
      </ProgressProvider>
    </MemoryRouter>
  );
}

const unitHeader = (label: string) =>
  screen.getByRole('button', { name: new RegExp(label) });
const moduleHeader = (title: string) =>
  screen.getByRole('button', { name: new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) });

describe('TrailPage navegação (busca, recolhimento, abas, continuar)', () => {
  it('busca filtra módulos por tema, sem acento, e abre os resultados', () => {
    renderTrail();
    const n4First = N4_MODULES_LIST[0];
    // Unidade N4 começa recolhida: o módulo dela não está na tela.
    expect(screen.queryByText(n4First.title)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Buscar módulo ou tema'), {
      target: { value: 'potencial' },
    });

    expect(screen.getByText(n4First.title)).toBeInTheDocument();
    // Módulo do N5 sem relação com o termo some da trilha.
    expect(screen.queryByText(N5_MODULES_LIST[0].title)).not.toBeInTheDocument();
  });

  it('busca sem resultado mostra a mensagem de nenhum módulo encontrado', () => {
    renderTrail();
    fireEvent.change(screen.getByLabelText('Buscar módulo ou tema'), {
      target: { value: 'xyzzy-inexistente' },
    });
    expect(
      screen.getByText(/Nenhum módulo encontrado para/)
    ).toBeInTheDocument();
  });

  it('recolhe e expande unidade e módulo (aria-expanded)', () => {
    renderTrail();
    const n5 = unitHeader('Unidade N5');
    expect(n5).toHaveAttribute('aria-expanded', 'true');

    const firstModule = moduleHeader(N5_MODULES_LIST[0].title);
    expect(firstModule).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(firstModule);
    expect(moduleHeader(N5_MODULES_LIST[0].title)).toHaveAttribute(
      'aria-expanded',
      'false'
    );
    fireEvent.click(moduleHeader(N5_MODULES_LIST[0].title));
    expect(moduleHeader(N5_MODULES_LIST[0].title)).toHaveAttribute(
      'aria-expanded',
      'true'
    );

    fireEvent.click(n5);
    expect(unitHeader('Unidade N5')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(N5_MODULES_LIST[0].title)).not.toBeInTheDocument();
    fireEvent.click(unitHeader('Unidade N5'));
    expect(unitHeader('Unidade N5')).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(N5_MODULES_LIST[0].title)).toBeInTheDocument();
  });

  it('abas N5/N4 destacam a unidade ativa, abrem a unidade e rolam até ela', async () => {
    renderTrail();
    const nav = screen.getByRole('navigation', { name: 'Navegação da trilha' });
    const tabN5 = within(nav).getByRole('button', { name: /^N5 ·/ });
    const tabN4 = within(nav).getByRole('button', { name: /^N4 ·/ });
    expect(tabN5).toHaveAttribute('aria-current', 'true');
    expect(tabN4).not.toHaveAttribute('aria-current');
    expect(unitHeader('Unidade N4')).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(tabN4);

    expect(within(nav).getByRole('button', { name: /^N4 ·/ })).toHaveAttribute(
      'aria-current',
      'true'
    );
    expect(within(nav).getByRole('button', { name: /^N5 ·/ })).not.toHaveAttribute(
      'aria-current'
    );
    expect(unitHeader('Unidade N4')).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(N4_MODULES_LIST[0].title)).toBeInTheDocument();
    await waitFor(() =>
      expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
    );
  });

  it('Continuar leva à próxima lição não concluída conforme o progresso salvo', () => {
    const done = ALL_LESSONS.slice(0, 3).map((l) => l.id);
    renderTrail(done);
    const next = ALL_LESSONS[3];
    const continuar = screen.getByRole('link', { name: /^Continuar$/ });
    expect(continuar).toHaveAttribute('href', `/licao/${next.id}`);
    // O botão grande do hero aponta para a mesma lição.
    expect(
      screen.getByRole('link', { name: new RegExp(`Continuar: ${next.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`) })
    ).toHaveAttribute('href', `/licao/${next.id}`);
  });
});
