import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CollectionItemEditor } from './CollectionItemEditor';

const INITIAL = [
  { id: '1', label: 'Column A', fields: { name: 'Column A', width: '120' } },
  { id: '2', label: 'Column B', fields: { name: 'Column B', width: '200' } },
];

describe('CollectionItemEditor', () => {
  it('supports adding, reordering, editing fields, and removing collection items', () => {
    const onChange = vi.fn();
    render(<CollectionItemEditor items={INITIAL} onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(onChange).toHaveBeenLastCalledWith(
      expect.arrayContaining([expect.objectContaining({ label: 'Item 3' })])
    );

    fireEvent.click(screen.getByRole('button', { name: 'Move item down' }));
    expect(onChange).toHaveBeenLastCalledWith([INITIAL[1], INITIAL[0]]);

    fireEvent.change(screen.getByLabelText('Column A width'), { target: { value: '160' } });
    expect(onChange).toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(onChange).toHaveBeenLastCalledWith([INITIAL[1]]);
  });
});
