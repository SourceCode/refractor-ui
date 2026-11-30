import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { FreehandSmartDrawBar, type FreehandDrawConfig } from './index';

describe('FreehandSmartDrawBar', () => {
  it('switches tools, adjusts width/opacity, toggles smart-shape, and forwards ref/override', () => {
    const ref = createRef<HTMLDivElement>();
    const onConfigChange = vi.fn<(cfg: FreehandDrawConfig) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { FreehandSmartDrawBar: { className: 'theme-draw-bar' } } }}
      >
        <FreehandSmartDrawBar ref={ref} onConfigChange={onConfigChange} data-testid="draw-root" />
      </PrismThemeProvider>
    );

    expect(FreehandSmartDrawBar.displayName).toBe('FreehandSmartDrawBar');
    expect(ref.current).toBe(screen.getByTestId('draw-root'));
    expect(screen.getByTestId('draw-root')).toHaveClass('refractor-freehand-smart-draw-bar', 'theme-draw-bar');

    fireEvent.click(screen.getByRole('radio', { name: 'Highlighter' }));
    expect(onConfigChange).toHaveBeenLastCalledWith(expect.objectContaining({ tool: 'highlighter' }));

    fireEvent.change(screen.getByLabelText('Stroke width'), { target: { value: '8' } });
    expect(onConfigChange).toHaveBeenLastCalledWith(expect.objectContaining({ strokeWidth: 8 }));

    fireEvent.change(screen.getByLabelText('Stroke opacity'), { target: { value: '50' } });
    expect(onConfigChange).toHaveBeenLastCalledWith(expect.objectContaining({ opacity: 50 }));

    fireEvent.click(screen.getByRole('switch', { name: /Smart-Shape/i }));
    expect(onConfigChange).toHaveBeenLastCalledWith(expect.objectContaining({ smartShape: false }));
  });
});
