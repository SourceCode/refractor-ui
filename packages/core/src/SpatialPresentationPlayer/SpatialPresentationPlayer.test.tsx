import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { SpatialPresentationPlayer, type PresentationFrame } from './index';

describe('SpatialPresentationPlayer', () => {
  it('renders frame 1..N playback bar, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(SpatialPresentationPlayer.displayName).toBe('SpatialPresentationPlayer');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            SpatialPresentationPlayer: { className: 'theme-player', style: { opacity: '0.96' } },
          },
        }}
      >
        <SpatialPresentationPlayer ref={ref} className="local-player" data-testid="player-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('player-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-spatial-presentation-player', 'theme-player', 'local-player');
    expect(screen.getByTestId('frame-counter')).toHaveTextContent('1 / 4');
    expect(screen.getByRole('button', { name: 'Previous frame' })).toBeDisabled();
  });

  it('steps via Prev/Next, keyboard shortcuts, progress bars, and toggles speaker notes', () => {
    const onFrameChange = vi.fn<(index: number, frame: PresentationFrame) => void>();
    render(<SpatialPresentationPlayer onFrameChange={onFrameChange} data-testid="player" />);

    const root = screen.getByTestId('player');
    fireEvent.click(screen.getByRole('button', { name: 'Next frame' }));
    expect(onFrameChange).toHaveBeenLastCalledWith(1, expect.objectContaining({ id: 'f2' }));
    expect(screen.getByTestId('frame-counter')).toHaveTextContent('2 / 4');

    fireEvent.keyDown(root, { key: 'End' });
    expect(screen.getByTestId('frame-counter')).toHaveTextContent('4 / 4');
    expect(screen.getByRole('button', { name: 'Next frame' })).toBeDisabled();

    fireEvent.keyDown(root, { key: 'Home' });
    expect(screen.getByTestId('frame-counter')).toHaveTextContent('1 / 4');

    fireEvent.keyDown(root, { key: 'ArrowRight' });
    fireEvent.keyDown(root, { key: 'ArrowLeft' });
    expect(screen.getByTestId('frame-counter')).toHaveTextContent('1 / 4');

    // IME composing ignored
    const composing = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true });
    Object.defineProperty(composing, 'isComposing', { value: true });
    fireEvent(root, composing);
    expect(screen.getByTestId('frame-counter')).toHaveTextContent('1 / 4');

    fireEvent.click(screen.getByTestId('speaker-notes-toggle'));
    expect(screen.getByTestId('speaker-notes-drawer')).toHaveTextContent(
      'Introduce refraction layers'
    );

    // Jump directly via progress segment button and step back with Prev button
    fireEvent.click(screen.getByRole('button', { name: 'Go to frame 3: Multiplayer Facilitation' }));
    expect(screen.getByTestId('frame-counter')).toHaveTextContent('3 / 4');
    fireEvent.click(screen.getByRole('button', { name: 'Previous frame' }));
    expect(screen.getByTestId('frame-counter')).toHaveTextContent('2 / 4');
  });

  it('handles empty frames, disabled state, and renders XSS notes literally', () => {
    const onFrameChange = vi.fn<(index: number, frame: PresentationFrame) => void>();
    const { unmount } = render(<SpatialPresentationPlayer frames={[]} onFrameChange={onFrameChange} />);
    expect(screen.getByTestId('frame-counter')).toHaveTextContent('0 / 0');
    unmount();

    const xss = '<script>window.__pres=1</script>';
    render(
      <SpatialPresentationPlayer
        frames={[{ id: 'x', title: xss, cameraLabel: '0,0', speakerNotes: xss }]}
        defaultNotesOpen
        disabled
        aria-label="Custom player"
        onFrameChange={onFrameChange}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByTestId('speaker-notes-drawer')).toHaveTextContent(xss);
  });
});
