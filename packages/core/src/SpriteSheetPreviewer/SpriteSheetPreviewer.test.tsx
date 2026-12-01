import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { SpriteSheetPreviewer } from './index';

describe('SpriteSheetPreviewer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('switches tags, plays frames at target FPS, adjusts slicing, and exports config', () => {
    const ref = createRef<HTMLDivElement>();
    const onConfigChange = vi.fn();
    const onExport = vi.fn();

    render(
      <SpriteSheetPreviewer
        ref={ref}
        data-testid="ssp-root"
        onConfigChange={onConfigChange}
        onExport={onExport}
      />
    );

    expect(ref.current).toBe(screen.getByTestId('ssp-root'));
    expect(SpriteSheetPreviewer.displayName).toBe('SpriteSheetPreviewer');
    expect(screen.getByText('Idle: #1 (1–4)')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Walk' }));
    expect(screen.getByText('Walk: #5 (5–10)')).toBeTruthy();
    expect(onConfigChange).toHaveBeenCalledWith(expect.objectContaining({ activeTag: 'Walk' }));

    fireEvent.change(screen.getByLabelText('Target FPS'), { target: { value: '10' } });
    expect(onConfigChange).toHaveBeenCalledWith(expect.objectContaining({ fps: 10 }));

    fireEvent.click(screen.getByRole('button', { name: 'Play sprite preview' }));
    act(() => {
      vi.advanceTimersByTime(110);
    });
    expect(screen.getByText('Walk: #6 (5–10)')).toBeTruthy();

    fireEvent.change(screen.getByLabelText('Grid columns'), { target: { value: '8' } });
    fireEvent.change(screen.getByLabelText('Grid rows'), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: 'POT Atlas' }));

    fireEvent.click(screen.getByRole('button', { name: 'Export' }));
    expect(onExport).toHaveBeenCalledWith({
      activeTag: 'Walk',
      fps: 10,
      playing: true,
      columns: 8,
      rows: 2,
      packing: 'pot-atlas',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Pause sprite preview' }));
    expect(onConfigChange).toHaveBeenLastCalledWith(expect.objectContaining({ playing: false }));
  });
});
