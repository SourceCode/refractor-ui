import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BreakpointViewportSwitcher } from './BreakpointViewportSwitcher';

describe('BreakpointViewportSwitcher', () => {
  it('switches presets, accepts custom pixel width, and toggles mobile-only layout override', () => {
    const onViewportChange = vi.fn();
    const onWidthChange = vi.fn();
    const onMobileOverrideChange = vi.fn();

    render(
      <BreakpointViewportSwitcher
        onViewportChange={onViewportChange}
        onWidthChange={onWidthChange}
        onMobileOverrideChange={onMobileOverrideChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Tablet' }));
    expect(onViewportChange).toHaveBeenLastCalledWith('tablet', 768);
    expect(onWidthChange).toHaveBeenLastCalledWith(768);

    fireEvent.click(screen.getByRole('button', { name: 'Mobile' }));
    expect(onViewportChange).toHaveBeenLastCalledWith('mobile', 390);

    fireEvent.change(screen.getByLabelText('Custom viewport width in pixels'), {
      target: { value: '1024' },
    });
    expect(onViewportChange).toHaveBeenLastCalledWith('custom', 1024);

    const mobileSwitch = screen.getByRole('switch', { name: /Mobile-only Layout/i });
    fireEvent.click(mobileSwitch);
    expect(onMobileOverrideChange).toHaveBeenCalledWith(true);
    expect(mobileSwitch).toHaveAttribute('aria-checked', 'true');
  });
});
