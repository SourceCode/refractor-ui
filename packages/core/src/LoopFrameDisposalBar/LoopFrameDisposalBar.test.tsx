import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LoopFrameDisposalBar } from './index';

describe('LoopFrameDisposalBar', () => {
  it('updates loop mode, reveals custom loop count, updates disposal, and switches export format', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    render(<LoopFrameDisposalBar ref={ref} data-testid="lfdb-root" onChange={onChange} />);

    expect(ref.current).toBe(screen.getByTestId('lfdb-root'));
    expect(LoopFrameDisposalBar.displayName).toBe('LoopFrameDisposalBar');
    expect(screen.queryByLabelText('Custom loop count')).toBeNull();

    fireEvent.change(screen.getByLabelText('Playback loop repetition'), {
      target: { value: 'custom' },
    });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ loopMode: 'custom' }));

    const countInput = screen.getByLabelText('Custom loop count');
    fireEvent.change(countInput, { target: { value: '12' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ customLoopCount: 12 }));

    fireEvent.change(screen.getByLabelText('Frame disposal method'), {
      target: { value: 'do-not-dispose' },
    });
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ disposalMethod: 'do-not-dispose' })
    );

    fireEvent.click(screen.getByRole('button', { name: 'APNG' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ exportFormat: 'APNG' }));

    fireEvent.click(screen.getByRole('button', { name: 'WebP' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ exportFormat: 'WebP' }));
  });
});
