import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { LaserPointerTrail, type LaserBeamColor, type LaserTrailPoint } from './index';

describe('LaserPointerTrail', () => {
  it('renders glowing SVG trail with viewBox and prism-contain-box, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(LaserPointerTrail.displayName).toBe('LaserPointerTrail');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            LaserPointerTrail: { className: 'theme-laser', style: { opacity: '0.97' } },
          },
        }}
      >
        <LaserPointerTrail ref={ref} className="local-laser" data-testid="laser-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('laser-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-laser-pointer-trail', 'theme-laser', 'local-laser');
    const svg = root.querySelector('svg[viewBox="0 0 360 180"]');
    expect(svg).not.toBeNull();
    expect(svg).toHaveClass('prism-contain-box');
    expect(screen.getByTestId('laser-polyline')).toBeInTheDocument();
  });

  it('draws a stroke on pointer drag, fades out cleanly, switches beam color, and pulses', () => {
    vi.useFakeTimers();
    const onStrokeComplete = vi.fn<(pts: ReadonlyArray<LaserTrailPoint>) => void>();
    const onBeamColorChange = vi.fn<(c: LaserBeamColor) => void>();

    render(
      <LaserPointerTrail
        fadeDurationMs={500}
        onStrokeComplete={onStrokeComplete}
        onBeamColorChange={onBeamColorChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Prism' }));
    fireEvent.click(screen.getByRole('button', { name: 'Amber' }));
    fireEvent.click(screen.getByRole('button', { name: 'Emerald' }));
    expect(onBeamColorChange).toHaveBeenCalledWith('emerald');

    const stage = screen.getByTestId('laser-stage');
    fireEvent.pointerDown(stage, { clientX: 20, clientY: 30 });
    fireEvent.pointerMove(stage, { clientX: 120, clientY: 90 });
    fireEvent.pointerUp(stage);

    expect(onStrokeComplete).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('laser-tip')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(520);
    });
    expect(screen.queryByTestId('laser-polyline')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Pulse' }));
    expect(screen.getByTestId('laser-polyline')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Clear trail' }));
    expect(screen.queryByTestId('laser-polyline')).not.toBeInTheDocument();
    vi.useRealTimers();
  });

  it('ignores pointer input when disabled', () => {
    const onStrokeComplete = vi.fn<(pts: ReadonlyArray<LaserTrailPoint>) => void>();
    render(<LaserPointerTrail disabled aria-label="Custom laser" onStrokeComplete={onStrokeComplete} />);
    const stage = screen.getByTestId('laser-stage');
    fireEvent.pointerDown(stage, { clientX: 10, clientY: 10 });
    fireEvent.pointerMove(stage, { clientX: 50, clientY: 50 });
    fireEvent.pointerUp(stage);
    expect(onStrokeComplete).not.toHaveBeenCalled();
  });
});
