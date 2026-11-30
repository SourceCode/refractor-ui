import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LogPatternClusterer } from './index';

describe('LogPatternClusterer', () => {
  it('renders deduplicated clusters with sparklines and handles selection', () => {
    const ref = createRef<HTMLDivElement>();
    const onSelectCluster = vi.fn();
    render(<LogPatternClusterer ref={ref} onSelectCluster={onSelectCluster} data-testid="lpc-root" />);

    expect(ref.current).toBe(screen.getByTestId('lpc-root'));
    fireEvent.click(screen.getByText(/Upstream timeout contacting/i));
    expect(onSelectCluster).toHaveBeenCalledWith(expect.objectContaining({ id: 'c-1' }));
  });

  it('renders empty state when clusters is empty', () => {
    render(<LogPatternClusterer clusters={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent(/no deduplicated log patterns/i);
  });
});
