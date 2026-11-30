import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { GlobalTimeframePicker } from './index';

describe('GlobalTimeframePicker', () => {
  it('switches relative presets, toggles live tail, and reveals custom range inputs', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<GlobalTimeframePicker ref={ref} onChange={onChange} data-testid="tf-root" />);

    expect(ref.current).toBe(screen.getByTestId('tf-root'));
    expect(GlobalTimeframePicker.displayName).toBe('GlobalTimeframePicker');

    fireEvent.click(screen.getByRole('button', { name: 'Past 15m' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ preset: '15m' }));

    fireEvent.click(screen.getByRole('button', { name: /Live Tail/i }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ liveTail: true }));

    fireEvent.click(screen.getByRole('button', { name: 'Custom' }));
    const fromInput = screen.getByLabelText('Start date and time');
    fireEvent.change(fromInput, { target: { value: '2026-11-30T10:00' } });
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ preset: 'custom', from: '2026-11-30T10:00' })
    );
  });
});
