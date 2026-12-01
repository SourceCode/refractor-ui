import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ShapeLibraryStencilManager } from './index';

describe('ShapeLibraryStencilManager', () => {
  it('filters stencils by search, pins/unpins libraries, and inserts stencils on click', () => {
    const ref = createRef<HTMLDivElement>();
    const onTogglePack = vi.fn();
    const onInsertStencil = vi.fn();
    render(
      <ShapeLibraryStencilManager
        ref={ref}
        onTogglePack={onTogglePack}
        onInsertStencil={onInsertStencil}
        data-testid="slsm-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('slsm-root'));
    expect(ShapeLibraryStencilManager.displayName).toBe('ShapeLibraryStencilManager');

    // Pin ERD library
    fireEvent.click(screen.getByLabelText('Pin ERD library'));
    expect(onTogglePack).toHaveBeenCalledWith('erd', true);
    expect(screen.getByRole('button', { name: 'Entity Table' })).toBeInTheDocument();

    // Insert a stencil
    fireEvent.click(screen.getByRole('button', { name: 'Entity Table' }));
    expect(onInsertStencil).toHaveBeenCalledWith({ id: 'erd-entity', label: 'Entity Table', packId: 'erd' });
    expect(screen.getByRole('status')).toHaveTextContent('Inserted: Entity Table');

    // Search for BPMN
    const searchInput = screen.getByLabelText('Search shape stencils');
    fireEvent.change(searchInput, { target: { value: 'Gateway' } });
    expect(screen.getByRole('button', { name: 'Exclusive Gateway' })).toBeInTheDocument();

    // Empty search result
    fireEvent.change(searchInput, { target: { value: 'zzzz-nonexistent' } });
    expect(screen.getByText('No matching stencils found.')).toBeInTheDocument();

    // Clear search
    fireEvent.click(screen.getByRole('button', { name: 'Clear stencil search' }));
    expect(searchInput).toHaveValue('');
  });
});
