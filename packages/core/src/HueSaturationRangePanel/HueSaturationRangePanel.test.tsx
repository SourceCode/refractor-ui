import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HueSaturationRangePanel } from './index';

describe('HueSaturationRangePanel', () => {
  it('adjusts HSL sliders, target swatches, eyedropper sampler, falloff, and range inversion', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    render(<HueSaturationRangePanel ref={ref} onChange={onChange} data-testid="hsrp-root" />);

    expect(ref.current).toBe(screen.getByTestId('hsrp-root'));
    expect(HueSaturationRangePanel.displayName).toBe('HueSaturationRangePanel');

    fireEvent.click(screen.getByRole('button', { name: 'Target Cyans' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ targetRange: 'Cyans' }));

    fireEvent.change(screen.getByLabelText('Hue shift'), { target: { value: '45' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ hue: 45 }));

    fireEvent.change(screen.getByLabelText('Saturation shift'), { target: { value: '-25' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ saturation: -25 }));

    fireEvent.change(screen.getByLabelText('Lightness shift'), { target: { value: '15' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ lightness: 15 }));

    fireEvent.click(screen.getByRole('button', { name: 'Eyedropper range sampler' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ samplerActive: true }));

    fireEvent.change(screen.getByLabelText('Hue range falloff'), { target: { value: '30' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ falloff: 30 }));

    fireEvent.click(screen.getByRole('button', { name: 'Invert hue range' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ invertRange: true }));

    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ targetRange: 'Master', hue: 0, saturation: 0, lightness: 0, invertRange: false })
    );
  });
});
