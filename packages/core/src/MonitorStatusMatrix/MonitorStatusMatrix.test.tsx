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

  it('handles __proto__, constructor, and toString monitor IDs without false mute states', () => {
    const onToggleMute = vi.fn();
    render(
      <MonitorStatusMatrix
        onToggleMute={onToggleMute}
        monitors={[
          { id: '__proto__', name: 'Proto Monitor', status: 'alert', scope: 'env:prod', muted: false },
          { id: 'constructor', name: 'Ctor Monitor', status: 'warn', scope: 'env:prod', muted: false },
          { id: 'toString', name: 'ToString Monitor', status: 'ok', scope: 'env:prod', muted: false },
        ]}
      />
    );

    const ctorBtn = screen.getByRole('button', { name: 'Mute Ctor Monitor' });
    expect(ctorBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(ctorBtn);
    expect(onToggleMute).toHaveBeenCalledWith('constructor', true);
    expect(screen.getByRole('button', { name: 'Unmute Ctor Monitor' })).toHaveAttribute('aria-pressed', 'true');
  });
});
