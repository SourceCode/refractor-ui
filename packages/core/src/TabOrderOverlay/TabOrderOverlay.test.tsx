import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TabOrderOverlay } from './TabOrderOverlay';

const CONTROLS = [
  { id: 'c1', label: 'Username Input', tabIndexOrder: 2 },
  { id: 'c2', label: 'Password Input', tabIndexOrder: 1 },
];

describe('TabOrderOverlay', () => {
  it('stamps sequential tab-order badges on click when active', () => {
    const onOrderChange = vi.fn();
    render(<TabOrderOverlay controls={CONTROLS} active onOrderChange={onOrderChange} />);

    fireEvent.click(screen.getByRole('button', { name: /Username Input/ }));
    expect(onOrderChange).toHaveBeenCalledWith([
      { id: 'c1', label: 'Username Input', tabIndexOrder: 1 },
      { id: 'c2', label: 'Password Input', tabIndexOrder: 1 },
    ]);
  });
});
