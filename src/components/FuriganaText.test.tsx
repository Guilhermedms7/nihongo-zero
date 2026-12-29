import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { FuriganaText } from './FuriganaText';

afterEach(cleanup);

describe('FuriganaText', () => {
  it('furigana nasce oculto e aparece só ao clicar', () => {
    render(
      <FuriganaText
        segments={[
          { base: '明日', reading: 'あした' },
          { base: 'は雨', reading: 'はあめ' },
          { base: 'です。' },
        ]}
      />
    );
    expect(screen.queryByText('あした')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /mostrar furigana/ }));
    expect(screen.getByText('あした')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ocultar furigana/ }));
    expect(screen.queryByText('あした')).not.toBeInTheDocument();
  });
});
