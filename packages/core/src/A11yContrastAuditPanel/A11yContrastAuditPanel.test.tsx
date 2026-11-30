import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { A11yContrastAuditPanel } from './A11yContrastAuditPanel';

describe('A11yContrastAuditPanel', () => {
  it('applies quick-fix actions, updates live open count, and rescans', () => {
    const onQuickFix = vi.fn();
    const onRescan = vi.fn();

    render(<A11yContrastAuditPanel onQuickFix={onQuickFix} onRescan={onRescan} />);

    expect(screen.getByRole('status')).toHaveTextContent('4 open');

    const fixButtons = screen.getAllByRole('button', { name: 'Quick Fix' });
    fireEvent.click(fixButtons[0]!);
    expect(onQuickFix).toHaveBeenCalledWith(expect.objectContaining({ id: 'a1' }));
    expect(screen.getByRole('status')).toHaveTextContent('3 open');

    fireEvent.click(screen.getByRole('button', { name: 'Re-scan Page' }));
    expect(onRescan).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('status')).toHaveTextContent('4 open');
  });
});
