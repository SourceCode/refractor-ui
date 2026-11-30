import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { CanvasGridSnapPopover, type CanvasGridSnapConfig } from './index';

describe('CanvasGridSnapPopover', () => {
  it('switches grid styles, toggles snap/guides, collapses popover, and forwards ref/override', () => {
    const ref = createRef<HTMLDivElement>();
    const onConfigChange = vi.fn<(cfg: CanvasGridSnapConfig) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { CanvasGridSnapPopover: { className: 'theme-grid-snap' } } }}
      >
        <CanvasGridSnapPopover ref={ref} onConfigChange={onConfigChange} data-testid="grid-root" />
      </PrismThemeProvider>
    );

    expect(CanvasGridSnapPopover.displayName).toBe('CanvasGridSnapPopover');
    expect(ref.current).toBe(screen.getByTestId('grid-root'));
    expect(screen.getByTestId('grid-root')).toHaveClass('refractor-canvas-grid-snap-popover', 'theme-grid-snap');

    fireEvent.click(screen.getByRole('radio', { name: 'Isometric' }));
    expect(onConfigChange).toHaveBeenLastCalledWith({
      gridStyle: 'isometric',
      snapToGrid: true,
      alignmentGuides: true,
    });

    fireEvent.click(screen.getByRole('switch', { name: /Snap to Grid/i }));
    expect(onConfigChange).toHaveBeenLastCalledWith({
      gridStyle: 'isometric',
      snapToGrid: false,
      alignmentGuides: true,
    });

    fireEvent.click(screen.getByRole('switch', { name: /Alignment Guides/i }));
    expect(onConfigChange).toHaveBeenLastCalledWith({
      gridStyle: 'isometric',
      snapToGrid: false,
      alignmentGuides: false,
    });

    fireEvent.click(screen.getByRole('button', { name: /Grid & Snap/i }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
