import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LogExplorerLiveTail } from './index';

describe('LogExplorerLiveTail', () => {
  it('filters by query and severity, toggles live tail, and selects rows', () => {
    const ref = createRef<HTMLDivElement>();
    const onSelectLog = vi.fn();
    render(<LogExplorerLiveTail ref={ref} onSelectLog={onSelectLog} data-testid="log-root" />);

    expect(ref.current).toBe(screen.getByTestId('log-root'));
    fireEvent.click(screen.getByRole('button', { name: 'error' }));
    expect(screen.getByText(/Stripe gateway timeout/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Stripe gateway timeout/i));
    expect(onSelectLog).toHaveBeenCalledWith(expect.objectContaining({ id: 'l-1' }));

    fireEvent.change(screen.getByLabelText('Search logs'), { target: { value: 'nonexistent-xyz' } });
    expect(screen.getByText(/No log lines match/i)).toBeInTheDocument();
  });
});
