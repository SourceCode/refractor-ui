import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ComponentToolboxPalette } from './ComponentToolboxPalette';

const ITEMS = [
  { id: 'btn', label: 'PrimaryButton', category: 'Common Controls', kind: 'Button' },
  { id: 'grid', label: 'DataTable', category: 'Data', kind: 'Grid' },
];

describe('ComponentToolboxPalette', () => {
  it('filters controls, collapses categories, and fires onSelectWidget', () => {
    const onSelectWidget = vi.fn();
    render(<ComponentToolboxPalette items={ITEMS} onSelectWidget={onSelectWidget} />);

    fireEvent.click(screen.getByRole('button', { name: /PrimaryButton/ }));
    expect(onSelectWidget).toHaveBeenCalledWith(ITEMS[0]);

    fireEvent.click(screen.getByRole('button', { name: 'Data' }));
    expect(screen.queryByRole('button', { name: /DataTable/ })).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Filter toolbox controls'), { target: { value: 'Primary' } });
    expect(screen.getByRole('button', { name: /PrimaryButton/ })).toBeInTheDocument();
  });
});
