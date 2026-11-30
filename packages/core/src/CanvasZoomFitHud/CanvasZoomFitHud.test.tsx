import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { CanvasZoomFitHud } from './index';

describe('CanvasZoomFitHud', () => {
  it('renders defaults, ref, and theme override, and steps zoom in/out/reset/fit/selection', () => {
    const ref = createRef<HTMLDivElement>();
    const onZoomChange = vi.fn<(z: number) => void>();
    const onFitAll = vi.fn();
    const onZoomToSelection = vi.fn();

    render(
      <PrismThemeProvider
        theme={{ components: { CanvasZoomFitHud: { className: 'theme-zoom-hud' } } }}
      >
        <CanvasZoomFitHud
          ref={ref}
          defaultZoom={100}
          onZoomChange={onZoomChange}
          onFitAll={onFitAll}
          onZoomToSelection={onZoomToSelection}
          data-testid="zoom-root"
        />
      </PrismThemeProvider>
    );

    expect(CanvasZoomFitHud.displayName).toBe('CanvasZoomFitHud');
    expect(ref.current).toBe(screen.getByTestId('zoom-root'));
    expect(screen.getByTestId('zoom-root')).toHaveClass('refractor-canvas-zoom-fit-hud', 'theme-zoom-hud');
    expect(screen.getByTestId('canvas-zoom-value')).toHaveTextContent('100%');

    fireEvent.click(screen.getByRole('button', { name: 'Zoom in' }));
    expect(onZoomChange).toHaveBeenLastCalledWith(110);

    fireEvent.click(screen.getByRole('button', { name: 'Zoom out' }));
    expect(onZoomChange).toHaveBeenLastCalledWith(100);

    fireEvent.click(screen.getByRole('button', { name: 'Fit all to screen' }));
    expect(onFitAll).toHaveBeenCalledTimes(1);
    expect(onZoomChange).toHaveBeenLastCalledWith(75);

    fireEvent.click(screen.getByRole('button', { name: 'Zoom to selection' }));
    expect(onZoomToSelection).toHaveBeenCalledTimes(1);
    expect(onZoomChange).toHaveBeenLastCalledWith(150);

    fireEvent.click(screen.getByRole('button', { name: 'Reset zoom to 100%' }));
    expect(onZoomChange).toHaveBeenLastCalledWith(100);
  });

  it('disables buttons at min/max bounds and when hasSelection is false, and handles NaN zoom', () => {
    const { rerender } = render(
      <CanvasZoomFitHud zoom={10} minZoom={10} maxZoom={200} hasSelection={false} />
    );
    expect(screen.getByRole('button', { name: 'Zoom out' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Zoom to selection' })).toBeDisabled();

    rerender(<CanvasZoomFitHud zoom={200} minZoom={10} maxZoom={200} />);
    expect(screen.getByRole('button', { name: 'Zoom in' })).toBeDisabled();

    rerender(<CanvasZoomFitHud zoom={Number.NaN} />);
    expect(screen.getByTestId('canvas-zoom-value')).toHaveTextContent('100%');
  });
});
