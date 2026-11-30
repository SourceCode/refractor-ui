import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SectionBlockOutlineTree } from './SectionBlockOutlineTree';

describe('SectionBlockOutlineTree', () => {
  it('collapses sections, toggles visibility, reorders nodes, selects blocks, and adds sections', () => {
    const onSelect = vi.fn();
    const onToggleVisibility = vi.fn();
    const onReorder = vi.fn();
    const onAddSection = vi.fn();

    render(
      <SectionBlockOutlineTree
        onSelect={onSelect}
        onToggleVisibility={onToggleVisibility}
        onReorder={onReorder}
        onAddSection={onAddSection}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Add Section' }));
    expect(onAddSection).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Display Heading' }));
    expect(onSelect).toHaveBeenCalledWith('blk-h1');

    fireEvent.click(screen.getByRole('button', { name: 'Hide Hero Section' }));
    expect(onToggleVisibility).toHaveBeenCalledWith('sec-hero', false);

    fireEvent.click(screen.getByRole('button', { name: 'Move Hero Section up' }));
    expect(onReorder).toHaveBeenCalledWith('sec-hero', 'up');

    fireEvent.click(screen.getByRole('button', { name: 'Collapse Hero Section' }));
    expect(screen.queryByRole('button', { name: 'Display Heading' })).toBeNull();
  });
});
