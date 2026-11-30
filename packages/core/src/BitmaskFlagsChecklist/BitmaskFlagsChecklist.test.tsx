import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BitmaskFlagsChecklist, formatBitmaskExpression } from './BitmaskFlagsChecklist';

const FLAGS = [
  { constant: 'WS_VISIBLE', bit: 1 },
  { constant: 'WS_BORDER', bit: 2 },
  { constant: 'WS_CAPTION', bit: 4 },
];

describe('BitmaskFlagsChecklist', () => {
  it('computes combined bitwise integer masks and pipe-delimited constant expressions', () => {
    const onChange = vi.fn();
    render(<BitmaskFlagsChecklist flags={FLAGS} value={3} onChange={onChange} />);

    expect(screen.getByText('WS_VISIBLE | WS_BORDER')).toBeInTheDocument();
    expect(formatBitmaskExpression(0, FLAGS)).toBe('0');

    fireEvent.click(screen.getByLabelText(/WS_CAPTION/));
    expect(onChange).toHaveBeenCalledWith(7, 'WS_VISIBLE | WS_BORDER | WS_CAPTION');

    fireEvent.click(screen.getByLabelText(/WS_VISIBLE/));
    expect(onChange).toHaveBeenCalledWith(2, 'WS_BORDER');
  });
});
