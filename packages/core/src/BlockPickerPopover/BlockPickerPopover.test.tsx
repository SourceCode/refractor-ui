import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BlockPickerPopover } from './BlockPickerPopover';

describe('BlockPickerPopover', () => {
  it('filters widgets by query, invokes onSelectBlock, and toggles open state', () => {
    const onSelectBlock = vi.fn();
    const onOpenChange = vi.fn();

    render(<BlockPickerPopover onSelectBlock={onSelectBlock} onOpenChange={onOpenChange} />);

    fireEvent.change(screen.getByLabelText('Search blocks'), { target: { value: 'Accordion' } });
    expect(screen.getByText('1 widgets')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Accordion/i }));
    expect(onSelectBlock).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'accordion', label: 'Accordion' })
    );

    fireEvent.change(screen.getByLabelText('Search blocks'), { target: { value: 'nonexistent' } });
    expect(screen.getByText(/No blocks matching/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Add Block' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
