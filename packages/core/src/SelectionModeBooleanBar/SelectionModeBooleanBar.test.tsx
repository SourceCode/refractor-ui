import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SelectionModeBooleanBar } from './index';

describe('SelectionModeBooleanBar', () => {
  it('toggles boolean modes, updates feather, anti-alias, and tolerance with clamping', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<SelectionModeBooleanBar ref={ref} onChange={onChange} data-testid="smb-root" />);

    expect(ref.current).toBe(screen.getByTestId('smb-root'));
    expect(SelectionModeBooleanBar.displayName).toBe('SelectionModeBooleanBar');

    const addBtn = screen.getByRole('button', { name: 'Add to selection' });
    fireEvent.click(addBtn);
    expect(addBtn).toHaveAttribute('aria-pressed', 'true');
    expect(onChange).toHaveBeenLastCalledWith({
      mode: 'add',
      featherPx: 0,
      antiAlias: true,
      tolerance: 32,
    });

    fireEvent.click(screen.getByRole('button', { name: 'Subtract from selection' }));
    fireEvent.click(screen.getByRole('button', { name: 'Intersect selection' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ mode: 'intersect' }));

    const featherInput = screen.getByLabelText('Feather radius in pixels');
    fireEvent.change(featherInput, { target: { value: '500' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ featherPx: 250 }));

    fireEvent.change(featherInput, { target: { value: '' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ featherPx: 0 }));

    const antiAlias = screen.getByLabelText('Anti-alias edges');
    fireEvent.click(antiAlias);
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ antiAlias: false }));

    const tolerance = screen.getByLabelText('Selection tolerance');
    fireEvent.change(tolerance, { target: { value: '999' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ tolerance: 255 }));
  });

  it('respects disabled prop and defaultValue', () => {
    render(
      <SelectionModeBooleanBar
        disabled
        defaultValue={{ mode: 'subtract', featherPx: 12, antiAlias: false, tolerance: 64 }}
      />
    );
    expect(screen.getByRole('button', { name: 'Subtract from selection' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Subtract from selection' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByLabelText('Feather radius in pixels')).toHaveValue(12);
  });
});
