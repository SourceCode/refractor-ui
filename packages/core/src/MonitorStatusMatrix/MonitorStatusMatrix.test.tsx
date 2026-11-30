import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MonitorStatusMatrix } from './index';

describe('MonitorStatusMatrix', () => {
  it('toggles monitor mute and global downtime', () => {
    const ref = createRef<HTMLDivElement>();
    const onToggleMute = vi.fn();
    const onToggleDowntime = vi.fn();
    render(
      <MonitorStatusMatrix
        ref={ref}
        onToggleMute={onToggleMute}
        onToggleDowntime={onToggleDowntime}
        data-testid="msm-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('msm-root'));
    fireEvent.click(screen.getByLabelText('Mute Checkout 5xx Rate'));
    expect(onToggleMute).toHaveBeenCalledWith('mon-1', true);

    fireEvent.click(screen.getByRole('button', { name: 'Schedule Downtime' }));
    expect(onToggleDowntime).toHaveBeenCalledWith(true);
  });
});
