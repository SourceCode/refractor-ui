import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ColorHarmonySpectrumWheel, computeHarmonyAngles } from './index';

describe('ColorHarmonySpectrumWheel', () => {
  it('renders spectrum wheel SVG, switches harmony rules, and rotates locked harmonic arms', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    render(
      <ColorHarmonySpectrumWheel
        ref={ref}
        defaultHue={60}
        defaultRule="Complementary"
        onChange={onChange}
        data-testid="chsw-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('chsw-root'));
    expect(ColorHarmonySpectrumWheel.displayName).toBe('ColorHarmonySpectrumWheel');

    const svg = screen.getByRole('img', { name: /Color harmony wheel/i });
    expect(svg).toHaveAttribute('viewBox', '0 0 180 180');
    expect(svg).toHaveClass('prism-contain-box');
    expect(screen.getByText('H1: 60°')).toBeInTheDocument();
    expect(screen.getByText('H2: 240°')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Triadic' }));
    expect(onChange).toHaveBeenCalledWith({
      baseHue: 60,
      rule: 'Triadic',
      angles: [60, 180, 300],
    });

    fireEvent.change(screen.getByLabelText('Base hue rotation'), { target: { value: '90' } });
    expect(onChange).toHaveBeenLastCalledWith({
      baseHue: 90,
      rule: 'Triadic',
      angles: [90, 210, 330],
    });

    expect(computeHarmonyAngles(0, 'Analogous')).toEqual([330, 0, 30]);
    expect(computeHarmonyAngles(0, 'Split-Complementary')).toEqual([0, 150, 210]);
  });
});
