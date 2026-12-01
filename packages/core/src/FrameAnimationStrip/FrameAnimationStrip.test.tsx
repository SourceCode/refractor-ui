import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { FrameAnimationStrip } from './index';
import type { AnimationFrameItem } from './index';

describe('FrameAnimationStrip', () => {
  it('supports ref forwarding, playback controls, stepping, and delay updates', () => {
    const ref = createRef<HTMLDivElement>();
    const onSelectFrame = vi.fn();
    const onFramesChange = vi.fn();
    const onPlayToggle = vi.fn();

    render(
      <FrameAnimationStrip
        ref={ref}
        data-testid="fas-root"
        onSelectFrame={onSelectFrame}
        onFramesChange={onFramesChange}
        onPlayToggle={onPlayToggle}
      />
    );

    expect(ref.current).toBe(screen.getByTestId('fas-root'));
    expect(FrameAnimationStrip.displayName).toBe('FrameAnimationStrip');
    expect(screen.getByText('1 / 4')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Play animation' }));
    expect(onPlayToggle).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: 'Pause animation' })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Step next frame' }));
    expect(onSelectFrame).toHaveBeenCalledWith('frame-2');
    expect(screen.getByText('2 / 4')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Step previous frame' }));
    expect(onSelectFrame).toHaveBeenCalledWith('frame-1');

    const delaySelect = screen.getByLabelText('Delay for frame 1');
    fireEvent.change(delaySelect, { target: { value: '0.5s' } });
    expect(onFramesChange).toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ id: 'frame-1', delay: '0.5s' })])
    );
  });

  it('adds, duplicates, and deletes frames while preventing deletion of the last frame', () => {
    const single: ReadonlyArray<AnimationFrameItem> = [
      { id: 'only', label: 'Base', delay: '0.1s', thumbnailTone: 'warning' },
    ];
    const onFramesChange = vi.fn();

    render(<FrameAnimationStrip defaultFrames={single} onFramesChange={onFramesChange} />);

    const deleteBtn = screen.getByRole('button', { name: 'Delete active frame' });
    expect((deleteBtn as HTMLButtonElement).disabled).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Add frame' }));
    expect(screen.getByText('2 / 2')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Duplicate active frame' }));
    expect(screen.getByText('3 / 3')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Delete active frame' }));
    expect(screen.getByText('2 / 2')).toBeTruthy();
  });

  it('allows direct frame selection via card button', () => {
    const onSelectFrame = vi.fn();
    render(<FrameAnimationStrip onSelectFrame={onSelectFrame} />);
    fireEvent.click(screen.getByRole('button', { name: 'Select frame 3: Mid 2' }));
    expect(onSelectFrame).toHaveBeenCalledWith('frame-3');
    expect(screen.getByText('3 / 4')).toBeTruthy();
  });
});
