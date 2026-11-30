import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SyntheticStepViewer } from './index';

describe('SyntheticStepViewer', () => {
  it('selects synthetic steps and shows assertion details and probe regions', () => {
    const ref = createRef<HTMLDivElement>();
    render(<SyntheticStepViewer ref={ref} data-testid="ssv-root" />);

    expect(ref.current).toBe(screen.getByTestId('ssv-root'));
    fireEvent.click(screen.getByRole('button', { name: /POST \/api\/v2\/checkout/i }));
    expect(screen.getByText(/Expected latency < 1000ms/i)).toBeInTheDocument();
    expect(screen.getByText(/eu-central-1/i)).toBeInTheDocument();
  });
});
