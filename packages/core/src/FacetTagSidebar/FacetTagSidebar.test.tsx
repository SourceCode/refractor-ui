import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { FacetTagSidebar } from './index';

describe('FacetTagSidebar', () => {
  it('toggles facet checkboxes and collapses groups', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<FacetTagSidebar ref={ref} onChange={onChange} data-testid="fts-root" />);

    expect(ref.current).toBe(screen.getByTestId('fts-root'));
    const cb = screen.getByLabelText(/504/i);
    fireEvent.click(cb);
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ status: ['504'] }));

    const sectionBtn = screen.getByRole('button', { name: 'Status Code' });
    fireEvent.click(sectionBtn);
    expect(sectionBtn).toHaveAttribute('aria-expanded', 'false');
  });
});
