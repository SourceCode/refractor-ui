import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { InvestigationNotebook } from './index';

describe('InvestigationNotebook', () => {
  it('renders initial cells and appends new cells via add actions', () => {
    const ref = createRef<HTMLDivElement>();
    const onAddCell = vi.fn();
    render(<InvestigationNotebook ref={ref} onAddCell={onAddCell} data-testid="inb-root" />);

    expect(ref.current).toBe(screen.getByTestId('inb-root'));
    fireEvent.click(screen.getByRole('button', { name: /Add trace/i }));
    expect(onAddCell).toHaveBeenCalledWith(expect.objectContaining({ kind: 'trace' }));
    expect(screen.getByText('New TRACE Cell')).toBeInTheDocument();
  });
});
