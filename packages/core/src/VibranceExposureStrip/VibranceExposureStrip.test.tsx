import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { VibranceExposureStrip } from './index';

describe('VibranceExposureStrip', () => {
  it('updates perceptual sliders and resets individual sliders on double-click', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    render(<VibranceExposureStrip ref={ref} onChange={onChange} data-testid="ves-root" />);

    expect(ref.current).toBe(screen.getByTestId('ves-root'));
    expect(VibranceExposureStrip.displayName).toBe('VibranceExposureStrip');

    const exposureSlider = screen.getByLabelText('Exposure');
    fireEvent.change(exposureSlider, { target: { value: '1.5' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ exposure: 1.5 }));

    fireEvent.doubleClick(exposureSlider);
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ exposure: 0 }));

    const gammaSlider = screen.getByLabelText('Gamma');
    fireEvent.change(gammaSlider, { target: { value: '1.8' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ gamma: 1.8 }));

    fireEvent.doubleClick(gammaSlider);
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ gamma: 1.0 }));

    const vibranceSlider = screen.getByLabelText('Vibrance (Skin-Safe)');
    fireEvent.change(vibranceSlider, { target: { value: '35' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ vibrance: 35 }));

    fireEvent.click(screen.getByRole('button', { name: /Reset All/i }));
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ exposure: 0, offset: 0, gamma: 1, temperature: 0, tint: 0, vibrance: 0 })
    );
  });
});
