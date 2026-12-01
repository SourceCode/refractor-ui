import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HistoryStatesSnapshotScrubber } from './index';

describe('HistoryStatesSnapshotScrubber', () => {
  it('supports undo/redo scrubbing, taking snapshots, and toggling History Brush source', () => {
    const ref = createRef<HTMLDivElement>();
    const onSelectState = vi.fn();
    const onTakeSnapshot = vi.fn();
    const onBrushSourceChange = vi.fn();

    render(
      <HistoryStatesSnapshotScrubber
        ref={ref}
        data-testid="hsss-root"
        onSelectState={onSelectState}
        onTakeSnapshot={onTakeSnapshot}
        onBrushSourceChange={onBrushSourceChange}
      />
    );

    expect(ref.current).toBe(screen.getByTestId('hsss-root'));
    expect(HistoryStatesSnapshotScrubber.displayName).toBe('HistoryStatesSnapshotScrubber');
    expect(screen.getByText('Edit Stack (5 / 5)')).toBeTruthy();

    const redoBtn = screen.getByRole('button', { name: 'Redo step' }) as HTMLButtonElement;
    expect(redoBtn.disabled).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Undo step' }));
    expect(onSelectState).toHaveBeenCalledWith(
      3,
      expect.objectContaining({ id: 'st-4', label: 'Layer Mask Paint' })
    );
    expect(screen.getByText('Edit Stack (4 / 5)')).toBeTruthy();
    expect(redoBtn.disabled).toBe(false);

    fireEvent.click(screen.getByRole('button', { name: /^Curves Adjustment/i }));
    expect(onSelectState).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ id: 'st-2', label: 'Curves Adjustment' })
    );

    fireEvent.click(screen.getByRole('button', { name: 'Take snapshot' }));
    expect(onTakeSnapshot).toHaveBeenCalledWith(
      expect.objectContaining({ basedOnStateId: 'st-2' })
    );
    expect(screen.getByText('Snapshots (2)')).toBeTruthy();

    const brushBtn = screen.getByRole('button', {
      name: 'Set History Brush source to Curves Adjustment',
    });
    fireEvent.click(brushBtn);
    expect(onBrushSourceChange).toHaveBeenCalledWith('st-2');

    fireEvent.click(brushBtn);
    expect(onBrushSourceChange).toHaveBeenLastCalledWith(null);
  });
});
