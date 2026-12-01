import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ColorBalanceSplitToning } from './index';

describe('ColorBalanceSplitToning', () => {
  it('scopes opposing color-axis sliders by tonal range and toggles preserve luminosity', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    render(<ColorBalanceSplitToning ref={ref} onChange={onChange} data-testid="cbst-root" />);

    expect(ref.current).toBe(screen.getByTestId('cbst-root'));
    expect(ColorBalanceSplitToning.displayName).toBe('ColorBalanceSplitToning');

    fireEvent.click(screen.getByRole('button', { name: 'Shadows' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ activeRange: 'Shadows' }));

    fireEvent.change(screen.getByLabelText('Cyan to Red balance'), { target: { value: '-35' } });
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ Shadows: expect.objectContaining({ cyanRed: -35 }) })
    );

    fireEvent.change(screen.getByLabelText('Yellow to Blue balance'), { target: { value: '40' } });
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ Shadows: expect.objectContaining({ yellowBlue: 40 }) })
    );

    fireEvent.click(screen.getByLabelText('Preserve Luminosity'));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ preserveLuminosity: false }));

    fireEvent.click(screen.getByRole('button', { name: /Reset Shadows/i }));
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ Shadows: { cyanRed: 0, magentaGreen: 0, yellowBlue: 0 } })
    );
  });
});
