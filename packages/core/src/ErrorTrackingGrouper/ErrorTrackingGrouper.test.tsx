import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ErrorTrackingGrouper } from './index';

describe('ErrorTrackingGrouper', () => {
  it('renders deduplicated error groups and handles selection', () => {
    const ref = createRef<HTMLDivElement>();
    const onSelectGroup = vi.fn();
    render(<ErrorTrackingGrouper ref={ref} onSelectGroup={onSelectGroup} data-testid="etg-root" />);

    expect(ref.current).toBe(screen.getByTestId('etg-root'));
    fireEvent.click(screen.getByText(/GatewayTimeoutError/i));
    expect(onSelectGroup).toHaveBeenCalledWith(expect.objectContaining({ id: 'err-1' }));
  });

  it('renders empty state when groups is empty', () => {
    render(<ErrorTrackingGrouper groups={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent(/zero unresolved/i);
  });
});
