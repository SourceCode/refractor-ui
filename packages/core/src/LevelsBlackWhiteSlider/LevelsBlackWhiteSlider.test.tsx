import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LevelsBlackWhiteSlider } from './index';

describe('LevelsBlackWhiteSlider', () => {
  it('renders histogram SVG and updates input and output clamp sliders', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    render(<LevelsBlackWhiteSlider ref={ref} onChange={onChange} data-testid="lbws-root" />);

    expect(ref.current).toBe(screen.getByTestId('lbws-root'));
    expect(LevelsBlackWhiteSlider.displayName).toBe('LevelsBlackWhiteSlider');

    const svg = screen.getByRole('img', { name: 'Tonal histogram' });
    expect(svg).toHaveAttribute('viewBox', '0 0 240 64');
    expect(svg).toHaveClass('prism-contain-box');

    fireEvent.change(screen.getByLabelText('Input shadows'), { target: { value: '24' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ shadows: 24 }));

    fireEvent.change(screen.getByLabelText('Input midtones'), { target: { value: '1.45' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ midtones: 1.45 }));

    fireEvent.change(screen.getByLabelText('Input highlights'), { target: { value: '230' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ highlights: 230 }));

    fireEvent.change(screen.getByLabelText('Output black point'), { target: { value: '12' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ outputBlack: 12 }));

    fireEvent.change(screen.getByLabelText('Output white point'), { target: { value: '240' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ outputWhite: 240 }));

    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ shadows: 0, midtones: 1, highlights: 255, outputBlack: 0, outputWhite: 255 })
    );
  });
});
