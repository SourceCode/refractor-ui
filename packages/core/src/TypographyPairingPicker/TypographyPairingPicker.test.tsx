import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TypographyPairingPicker } from './TypographyPairingPicker';

describe('TypographyPairingPicker', () => {
  it('switches font pairings and adjusts base size, line height, letter spacing, and scale', () => {
    const onChange = vi.fn();
    render(<TypographyPairingPicker onChange={onChange} />);

    fireEvent.click(screen.getByRole('radio', { name: /Editorial Serif/i }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ pairingId: 'editorial' }));

    fireEvent.change(screen.getByLabelText('Base font size'), { target: { value: '18' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ baseSizePx: 18 }));

    fireEvent.change(screen.getByLabelText('Line height'), { target: { value: '1.65' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ lineHeight: 1.65 }));

    fireEvent.change(screen.getByLabelText('Letter spacing'), { target: { value: '0.04' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ letterSpacingEm: 0.04 }));

    fireEvent.change(screen.getByLabelText('Type scale ratio'), { target: { value: '1.35' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ scaleRatio: 1.35 }));
  });
});
