import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TraceWaterfallInspector } from './index';

describe('TraceWaterfallInspector', () => {
  it('selects spans and switches across all four drawer tabs', () => {
    const ref = createRef<HTMLDivElement>();
    const onSelectSpan = vi.fn();
    render(<TraceWaterfallInspector ref={ref} onSelectSpan={onSelectSpan} data-testid="twi-root" />);

    expect(ref.current).toBe(screen.getByTestId('twi-root'));
    fireEvent.click(screen.getByRole('button', { name: /orders-db/i }));
    expect(onSelectSpan).toHaveBeenCalledWith(expect.objectContaining({ id: 'sp-3' }));

    fireEvent.click(screen.getByRole('tab', { name: 'Logs' }));
    expect(screen.getByText(/Row lock wait/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Host Metrics' }));
    expect(screen.getByText(/Host CPU/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'SQL / HTTP Payload' }));
    expect(screen.getByText(/RETURNING id/i)).toBeInTheDocument();
  });
});
