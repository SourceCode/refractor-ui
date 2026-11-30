import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ComponentTrayShelf } from './ComponentTrayShelf';

const ITEMS = [
  { id: 't1', name: 'refreshTimer', typeName: 'Timer' },
  { id: 'w1', name: 'fsWatcher', typeName: 'FileSystemWatcher' },
];

describe('ComponentTrayShelf', () => {
  it('renders non-visual components and invokes onSelect', () => {
    const onSelect = vi.fn();
    render(<ComponentTrayShelf components={ITEMS} selectedId="t1" onSelect={onSelect} />);

    expect(screen.getByRole('button', { name: /refreshTimer/ })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: /fsWatcher/ }));
    expect(onSelect).toHaveBeenCalledWith('w1');
  });
});
