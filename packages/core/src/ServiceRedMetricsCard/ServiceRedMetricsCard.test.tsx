import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ServiceRedMetricsCard } from './index';

describe('ServiceRedMetricsCard', () => {
  it('renders RED golden signals and reflects health state', () => {
    const ref = createRef<HTMLDivElement>();
    render(<ServiceRedMetricsCard ref={ref} serviceName="auth-svc" errorRatePct={3.1} data-testid="red-root" />);

    expect(ref.current).toBe(screen.getByTestId('red-root'));
    expect(screen.getByTestId('red-root')).toHaveAttribute('data-health', 'critical');
    expect(screen.getByText('auth-svc')).toBeInTheDocument();
    expect(screen.getByText('3.10%')).toBeInTheDocument();
  });
});
