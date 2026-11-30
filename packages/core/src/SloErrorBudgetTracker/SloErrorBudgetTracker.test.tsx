import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SloErrorBudgetTracker } from './index';

describe('SloErrorBudgetTracker', () => {
  it('computes healthy and breached SLO states cleanly', () => {
    const ref = createRef<HTMLDivElement>();
    const { rerender } = render(<SloErrorBudgetTracker ref={ref} data-testid="slo-root" />);

    expect(ref.current).toBe(screen.getByTestId('slo-root'));
    expect(screen.getByTestId('slo-root')).toHaveAttribute('data-status', 'healthy');

    rerender(<SloErrorBudgetTracker currentPct={99.8} targetPct={99.95} remainingBudgetPct={4} data-testid="slo-root" />);
    expect(screen.getByTestId('slo-root')).toHaveAttribute('data-status', 'breached');
  });
});
