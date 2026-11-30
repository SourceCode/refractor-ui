import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CategoryTreePropertyDialog } from './CategoryTreePropertyDialog';

const CATEGORIES = [
  {
    id: 'common',
    label: 'Common Properties',
    children: [{ id: 'startup', label: 'Startup Project', content: <div>Startup form</div> }],
  },
  {
    id: 'config',
    label: 'Configuration Properties',
    children: [{ id: 'linker', label: 'Linker', content: <div>Linker form</div> }],
  },
];

describe('CategoryTreePropertyDialog', () => {
  it('expands/collapses category nodes, switches right-hand form, and fires footer actions', () => {
    const onApply = vi.fn();
    const onActiveCategoryChange = vi.fn();

    render(
      <CategoryTreePropertyDialog
        categories={CATEGORIES}
        scopeBar={<div>Scope Bar</div>}
        dirty
        onApply={onApply}
        onActiveCategoryChange={onActiveCategoryChange}
      />
    );

    expect(screen.getByText('Startup form')).toBeInTheDocument();
    expect(screen.getByText('Scope Bar')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Linker' }));
    expect(onActiveCategoryChange).toHaveBeenCalledWith('linker');
    expect(screen.getByText('Linker form')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Collapse Common Properties' }));
    expect(screen.queryByRole('button', { name: 'Startup Project' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Expand Common Properties' }));
    expect(screen.getByRole('button', { name: 'Startup Project' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(onApply).toHaveBeenCalledTimes(1);
  });
});
