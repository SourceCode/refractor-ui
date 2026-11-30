import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PeriodChangeWidget } from './index';

describe('PeriodChangeWidget', () => {
  it('computes percentage and absolute deltas accurately', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <PeriodChangeWidget
        ref={ref}
        metrics={[{ id: 'm1', label: 'Latency', current: 80, previous: 100, unit: 'ms', lowerIsBetter: true }]}
        data-testid="pcw-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('pcw-root'));
    expect(screen.getByText(/-20\.0%/)).toBeInTheDocument();
    expect(screen.getByText(/-20 ms/)).toBeInTheDocument();
  });

  it('renders empty state when metrics array is empty', () => {
    render(<PeriodChangeWidget metrics={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent(/no comparative period metrics/i);
  });
});
