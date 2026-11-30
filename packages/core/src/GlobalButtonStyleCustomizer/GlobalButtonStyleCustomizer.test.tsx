import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GlobalButtonStyleCustomizer } from './GlobalButtonStyleCustomizer';

describe('GlobalButtonStyleCustomizer', () => {
  it('switches button tiers, shapes, hover fill, border weight, and form field styles', () => {
    const onChange = vi.fn();
    render(<GlobalButtonStyleCustomizer onChange={onChange} />);

    fireEvent.click(screen.getByRole('tab', { name: 'secondary' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ tier: 'secondary' }));

    fireEvent.click(screen.getByRole('button', { name: 'square' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ shape: 'square' }));

    fireEvent.click(screen.getByRole('button', { name: 'tint' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ hoverFill: 'tint' }));

    fireEvent.change(screen.getByLabelText('Button border weight'), { target: { value: '3' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ borderWeightPx: 3 }));

    fireEvent.click(screen.getByRole('button', { name: 'bordered' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ formFieldStyle: 'bordered' }));
  });
});
