import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { IncidentResponderRail } from './index';

describe('IncidentResponderRail', () => {
  it('renders severity badge, responder roles, pinned snapshots, and timeline', () => {
    const ref = createRef<HTMLDivElement>();
    render(<IncidentResponderRail ref={ref} data-testid="irr-root" />);

    expect(ref.current).toBe(screen.getByTestId('irr-root'));
    expect(screen.getByText('SEV-1')).toBeInTheDocument();
    expect(screen.getAllByText('Elena Vance').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Enabled secondary Stripe failover/i)).toBeInTheDocument();
  });
});
