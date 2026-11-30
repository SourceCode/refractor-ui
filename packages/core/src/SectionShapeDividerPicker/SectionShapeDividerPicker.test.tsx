import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SectionShapeDividerPicker } from './SectionShapeDividerPicker';

describe('SectionShapeDividerPicker', () => {
  it('switches edge, shape, height, stroke width, and flip state', () => {
    const onChange = vi.fn();
    render(<SectionShapeDividerPicker onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'top' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ edge: 'top' }));

    fireEvent.click(screen.getByRole('button', { name: 'notch' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ shape: 'notch' }));

    fireEvent.change(screen.getByLabelText('Divider height'), { target: { value: '72' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ heightPx: 72 }));

    fireEvent.change(screen.getByLabelText('Divider stroke width'), { target: { value: '4' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ strokeWidth: 4 }));

    fireEvent.click(screen.getByRole('button', { name: 'Flip Edge' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ flipped: true }));
  });
});
