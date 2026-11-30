import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DynamicCollectionBinder } from './DynamicCollectionBinder';

describe('DynamicCollectionBinder', () => {
  it('binds a dynamic CMS field, unbinds back to static, and toggles popover', () => {
    const onChange = vi.fn();
    render(<DynamicCollectionBinder onChange={onChange} />);

    fireEvent.click(screen.getByRole('option', { name: /Price/i }));
    expect(onChange).toHaveBeenLastCalledWith('product.price');
    expect(screen.getByText('Bound: Price')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Unbind dynamic field' }));
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(screen.getByText('Static value (unbound)')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Hide Fields' }));
    expect(screen.queryByRole('listbox')).toBeNull();
  });
});
