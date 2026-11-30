import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { CanvasMinimapNavigator, type MinimapViewport } from './index';

describe('CanvasMinimapNavigator', () => {
  it('renders defaults, items, viewport rectangle, ref, and theme overrides', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <PrismThemeProvider
        theme={{
          components: {
            CanvasMinimapNavigator: { className: 'theme-minimap', style: { opacity: '0.95' } },
          },
        }}
      >
        <CanvasMinimapNavigator ref={ref} data-testid="minimap-root" />
      </PrismThemeProvider>
    );

    expect(CanvasMinimapNavigator.displayName).toBe('CanvasMinimapNavigator');
    const root = screen.getByTestId('minimap-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-canvas-minimap-navigator', 'theme-minimap');
    expect(screen.getByTestId('minimap-viewport-rect')).toBeInTheDocument();
  });

  it('pans viewport on radar click and Center button, and toggles collapse', () => {
    const onViewportChange = vi.fn<(vp: MinimapViewport) => void>();
    const onCollapsedChange = vi.fn<(c: boolean) => void>();

    render(
      <CanvasMinimapNavigator
        onViewportChange={onViewportChange}
        onCollapsedChange={onCollapsedChange}
      />
    );

    const radar = screen.getByRole('button', { name: /Board radar viewport/i });
    vi.spyOn(radar, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 100,
      right: 200,
      bottom: 100,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.click(radar, { clientX: 160, clientY: 80 });
    expect(onViewportChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('status')).toHaveTextContent(/Panned viewport to/);

    fireEvent.click(screen.getByRole('button', { name: 'Center' }));
    expect(onViewportChange).toHaveBeenLastCalledWith({ x: 50, y: 50, width: 34, height: 30 });

    // Zero-size rect fallback
    vi.spyOn(radar, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 0,
      height: 0,
      right: 0,
      bottom: 0,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });
    fireEvent.click(radar, { clientX: 10, clientY: 10 });

    const collapseBtn = screen.getByRole('button', { name: 'Collapse minimap' });
    fireEvent.click(collapseBtn);
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    expect(screen.queryByTestId('minimap-viewport-rect')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Expand minimap' }));
    expect(screen.getByTestId('minimap-viewport-rect')).toBeInTheDocument();
  });

  it('handles all item tones, non-finite coordinates, and XSS titles safely', () => {
    const xss = '<script>alert(1)</script>';
    render(
      <CanvasMinimapNavigator
        title={xss}
        defaultViewport={{ x: Number.NaN, y: Number.POSITIVE_INFINITY, width: 20, height: 20 }}
        items={[
          { id: '1', label: 'A', x: 5, y: 5, width: 10, height: 10, tone: 'secondary' },
          { id: '2', label: 'B', x: 25, y: 25, width: 10, height: 10, tone: 'success' },
          { id: '3', label: 'C', x: 45, y: 45, width: 10, height: 10, tone: 'warning' },
          { id: '4', label: 'D', x: 65, y: 65, width: 10, height: 10, tone: 'info' },
        ]}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
  });
});
