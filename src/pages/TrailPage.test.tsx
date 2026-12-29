import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { TrailPage, UnitTrailPage } from './TrailPage';
import { ProgressProvider } from '../context/ProgressContext';
import { ALL_LESSONS, N4_MODULES_LIST, N5_MODULES_LIST } from '../data/modulesData';

afterEach(cleanup);
beforeEach(() => {
  localStorage.clear();
  Element.prototype.scrollIntoView = vi.fn();
});

function renderApp(route = '/', completedLessons: string[] = []) {
  if (completedLessons.length > 0) {
    localStorage.setItem(
      'nihongo_zero_progress_v1',
      JSON.stringify({ completedLessons, masteredKana: [] })
    );
  }
  render(
    <MemoryRouter initialEntries={[route]}>
      <ProgressProvider>
        <Routes>
          <Route path="/" element={<TrailPage />} />
          <Route path="/trilha/:unit" element={<UnitTrailPage />} />
        </Routes>
      </ProgressProvider>
    </MemoryRouter>
  );
}

const moduleHeader = (title: string) =>
  screen.getByRole('button', {
    name: new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
  });

describe('Tela de seções (página inicial da trilha)', () => {
  it('mostra um card por unidade, sem empilhar os módulos de N5 e N4', () => {
    renderApp();
    expect(screen.getByRole('link', { name: 'Abrir Unidade N5' })).toHaveAttribute(
      'href',
      '/trilha/n5'
    );
    expect(screen.getByRole('link', { name: 'Abrir Unidade N4' })).toHaveAttribute(
      'href',
      '/trilha/n4'
    );
    // Nenhum módulo aparece na tela de seções.
    expect(screen.queryByText(N5_MODULES_LIST[0].title)).not.toBeInTheDocument();
    expect(screen.queryByText(N4_MODULES_LIST[0].title)).not.toBeInTheDocument();
    // Progresso por unidade visível.
    expect(screen.getByText(/0\/36 módulos concluídos/)).toBeInTheDocument();
    expect(screen.getByText(/0\/25 módulos concluídos/)).toBeInTheDocument();
  });

  it('Continuar da unidade atual leva direto à próxima lição', () => {
    const done = ALL_LESSONS.slice(0, 3).map((l) => l.id);
    renderApp('/', done);
    const next = ALL_LESSONS[3];
    expect(screen.getByRole('link', { name: /^Continuar$/ })).toHaveAttribute(
      'href',
      `/licao/${next.id}`
    );
    expect(screen.getByText('Você está aqui')).toBeInTheDocument();
    // A outra unidade (ainda não alcançada) oferece Prévia, não Continuar.
    expect(screen.getByRole('link', { name: /^Prévia/ })).toHaveAttribute(
      'href',
      '/trilha/n4'
    );
  });

  it('unidade concluída mostra selo e botão Revisar', () => {
    const done = N5_MODULES_LIST.flatMap((m) => m.lessons).map((l) => l.id);
    renderApp('/', done);
    expect(screen.getByText('Concluído!')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Revisar$/ })).toHaveAttribute(
      'href',
      '/trilha/n5'
    );
  });
});

describe('Página da unidade (/trilha/n5 e /trilha/n4)', () => {
  it('mostra só os módulos da unidade, com voltar para as seções', () => {
    renderApp('/trilha/n4');
    expect(screen.getByRole('heading', { name: 'Unidade N4' })).toBeInTheDocument();
    expect(screen.getByText(N4_MODULES_LIST[0].title)).toBeInTheDocument();
    expect(screen.queryByText(N5_MODULES_LIST[0].title)).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Voltar para as seções/ })
    ).toHaveAttribute('href', '/');
    // Troca para a outra unidade é link de página.
    const nav = screen.getByRole('navigation', { name: 'Navegação da Unidade N4' });
    expect(within(nav).getByRole('link', { name: /^N5 ·/ })).toHaveAttribute(
      'href',
      '/trilha/n5'
    );
    expect(within(nav).getByText(/^N4 ·/)).toHaveAttribute('aria-current', 'page');
  });

  it('busca filtra módulos por tema, sem acento, dentro da unidade', () => {
    renderApp('/trilha/n4');
    const n4First = N4_MODULES_LIST[0];
    fireEvent.change(screen.getByLabelText('Buscar módulo ou tema'), {
      target: { value: 'potencial' },
    });
    expect(screen.getByText(n4First.title)).toBeInTheDocument();
    expect(screen.queryByText(N4_MODULES_LIST[5].title)).not.toBeInTheDocument();
  });

  it('busca sem resultado mostra a mensagem de nenhum módulo encontrado', () => {
    renderApp('/trilha/n5');
    fireEvent.change(screen.getByLabelText('Buscar módulo ou tema'), {
      target: { value: 'xyzzy-inexistente' },
    });
    expect(screen.getByText(/Nenhum módulo encontrado para/)).toBeInTheDocument();
  });

  it('recolhe e expande módulo (aria-expanded); só o atual abre por padrão', () => {
    renderApp('/trilha/n5');
    const first = moduleHeader(N5_MODULES_LIST[0].title);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(moduleHeader(N5_MODULES_LIST[1].title)).toHaveAttribute(
      'aria-expanded',
      'false'
    );
    fireEvent.click(first);
    expect(moduleHeader(N5_MODULES_LIST[0].title)).toHaveAttribute(
      'aria-expanded',
      'false'
    );
    fireEvent.click(moduleHeader(N5_MODULES_LIST[0].title));
    expect(moduleHeader(N5_MODULES_LIST[0].title)).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('Continuar da unidade leva à próxima lição conforme o progresso salvo', () => {
    const done = ALL_LESSONS.slice(0, 3).map((l) => l.id);
    renderApp('/trilha/n5', done);
    expect(screen.getByRole('link', { name: /^Continuar$/ })).toHaveAttribute(
      'href',
      `/licao/${ALL_LESSONS[3].id}`
    );
  });

  it('filtros da unidade separam em andamento, concluídos e bloqueados', () => {
    renderApp('/trilha/n5');
    fireEvent.click(screen.getByRole('button', { name: 'Bloqueados' }));
    expect(screen.queryByText(N5_MODULES_LIST[0].title)).not.toBeInTheDocument();
    expect(screen.getByText(N5_MODULES_LIST[1].title)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Concluídos' }));
    expect(screen.getByText(/Nenhum módulo neste filtro/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Todos os módulos' }));
    expect(screen.getByText(N5_MODULES_LIST[0].title)).toBeInTheDocument();
  });

  it('unidade inválida volta para a tela de seções', () => {
    renderApp('/trilha/n3');
    expect(screen.getByRole('heading', { name: 'Seções do curso' })).toBeInTheDocument();
  });
});
