import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SynchronizedCrosshairBar } from './index';

describe('SynchronizedCrosshairBar', () => {
  it('scrubs across timestamps and fires onScrub with aligned metrics', () => {
    const ref = createRef<HTMLDivElement>();
    const onScrub = vi.fn();
    render(<SynchronizedCrosshairBar ref={ref} onScrub={onScrub} data-testid="scb-root" />);

    expect(ref.current).toBe(screen.getByTestId('scb-root'));
    const slider = screen.getByLabelText('Scrub synchronized chart timestamp');
    fireEvent.change(slider, { target: { value: '0' } });
    expect(onScrub).toHaveBeenCalledWith(0, expect.objectContaining({ timestamp: '19:20 UTC' }));
  });
});
