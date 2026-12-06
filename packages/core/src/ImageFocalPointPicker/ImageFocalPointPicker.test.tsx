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

  it('sanitizes imageSrc and falls back to SVG on unsafe URIs while allowing safe URLs and raster data URIs', () => {
    const { container, rerender } = render(
      <ImageFocalPointPicker imageSrc="data:image/svg+xml,<svg onload=alert(1)/>" />
    );
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('svg')).not.toBeNull();

    rerender(<ImageFocalPointPicker imageSrc="javascript:alert(1)" />);
    expect(container.querySelector('img')).toBeNull();

    rerender(<ImageFocalPointPicker imageSrc="//evil.example/beacon.png" />);
    expect(container.querySelector('img')).toBeNull();

    rerender(<ImageFocalPointPicker imageSrc="https://example.com/photo.jpg" imageAlt="Safe preview" />);
    expect(screen.getByAltText('Safe preview')).toHaveAttribute('src', 'https://example.com/photo.jpg');
  });
});
