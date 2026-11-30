import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ImageFocalPointPicker } from './ImageFocalPointPicker';

describe('ImageFocalPointPicker', () => {
  it('updates focal point via pointer click, keyboard arrows, crop switch, and reset', () => {
    const onChange = vi.fn();
    render(<ImageFocalPointPicker onChange={onChange} />);

    const frame = screen.getByTestId('focal-point-frame');
    vi.spyOn(frame, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      width: 200,
      height: 100,
      right: 200,
      bottom: 100,
      toJSON: () => ({}),
    });

    fireEvent.pointerDown(frame, { button: 0, clientX: 50, clientY: 25 });
    expect(onChange).toHaveBeenLastCalledWith({ x: 25, y: 25 });

    const dot = screen.getByTestId('focal-point-dot');
    fireEvent.keyDown(dot, { key: 'ArrowRight', shiftKey: true });
    expect(onChange).toHaveBeenLastCalledWith({ x: 35, y: 25 });

    fireEvent.keyDown(dot, { key: 'ArrowDown' });
    expect(onChange).toHaveBeenLastCalledWith({ x: 35, y: 27 });

    fireEvent.click(screen.getByRole('button', { name: '1:1' }));
    expect(screen.getByRole('button', { name: '1:1' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Reset focal point' }));
    expect(onChange).toHaveBeenLastCalledWith({ x: 50, y: 50 });
  });
});
