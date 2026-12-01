import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { FreeTransformWarpGridBar } from './index';

describe('FreeTransformWarpGridBar', () => {
  it('selects pivot points, scales proportionally when locked, toggles skew/perspective, and selects warp presets', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<FreeTransformWarpGridBar ref={ref} onChange={onChange} data-testid="ftwgb-root" />);

    expect(ref.current).toBe(screen.getByTestId('ftwgb-root'));
    expect(FreeTransformWarpGridBar.displayName).toBe('FreeTransformWarpGridBar');

    const topLeft = screen.getByRole('button', { name: 'Pivot top-left' });
    fireEvent.click(topLeft);
    expect(topLeft).toHaveAttribute('aria-pressed', 'true');
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ pivot: 'top-left' }));

    // Locked aspect ratio (640x480 -> 4:3): setting width to 320 scales height to 240
    fireEvent.change(screen.getByLabelText('Transform width'), { target: { value: '320' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ width: 320, height: 240 }));

    // Setting height to 120 scales width to 160
    fireEvent.change(screen.getByLabelText('Transform height'), { target: { value: '120' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ width: 160, height: 120 }));

    // Unlock aspect ratio and verify independent edits
    fireEvent.click(screen.getByRole('button', { name: 'Unlock aspect ratio' }));
    fireEvent.change(screen.getByLabelText('Transform width'), { target: { value: '500' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ width: 500, height: 120, lockAspectRatio: false }));
    fireEvent.change(screen.getByLabelText('Transform height'), { target: { value: '250' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ width: 500, height: 250 }));

    fireEvent.change(screen.getByLabelText('Rotation angle in degrees'), { target: { value: '45' } });
    fireEvent.click(screen.getByRole('button', { name: 'Skew' }));
    fireEvent.click(screen.getByRole('button', { name: 'Perspective' }));
    fireEvent.change(screen.getByLabelText('Bezier mesh warp preset'), { target: { value: 'mesh-3x3' } });

    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        rotation: 45,
        skewEnabled: true,
        perspectiveEnabled: true,
        warpPreset: 'mesh-3x3',
      })
    );
  });
});
