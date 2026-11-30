import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { TwoTierObjectLock, type ObjectLockTier } from './index';

describe('TwoTierObjectLock', () => {
  it('renders defaults, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(TwoTierObjectLock.displayName).toBe('TwoTierObjectLock');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            TwoTierObjectLock: { className: 'theme-lock', style: { opacity: '0.96' } },
          },
        }}
      >
        <TwoTierObjectLock ref={ref} className="local-lock" data-testid="lock-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('lock-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-two-tier-object-lock', 'theme-lock', 'local-lock');
    expect(screen.getByTestId('lock-tier-unlocked')).toHaveAttribute('aria-pressed', 'true');
  });

  it('cycles across unlocked, standard, and facilitator tiers', () => {
    const onLockTierChange = vi.fn<(tier: ObjectLockTier) => void>();
    render(<TwoTierObjectLock onLockTierChange={onLockTierChange} />);

    fireEvent.click(screen.getByTestId('lock-tier-standard'));
    expect(onLockTierChange).toHaveBeenLastCalledWith('standard');
    expect(screen.getByTestId('lock-tier-standard')).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByTestId('lock-tier-facilitator'));
    expect(onLockTierChange).toHaveBeenLastCalledWith('facilitator');
    expect(screen.getByRole('status')).toHaveTextContent('Facilitator Lock');

    fireEvent.click(screen.getByTestId('lock-tier-unlocked'));
    expect(onLockTierChange).toHaveBeenLastCalledWith('unlocked');
  });

  it('restricts facilitator tier for non-facilitator participants and handles XSS & disabled', () => {
    const onLockTierChange = vi.fn<(tier: ObjectLockTier) => void>();
    const { unmount } = render(
      <TwoTierObjectLock
        isFacilitator={false}
        defaultLockTier="facilitator"
        onLockTierChange={onLockTierChange}
      />
    );

    expect(screen.getByTestId('lock-role-badge')).toHaveTextContent('Participant Role');
    expect(screen.getByTestId('lock-tier-unlocked')).toBeDisabled();
    expect(screen.getByTestId('lock-tier-standard')).toBeDisabled();
    expect(screen.getByTestId('lock-tier-facilitator')).toBeDisabled();
    unmount();

    const xss = '<script>window.__lock=1</script>';
    const { rerender } = render(
      <TwoTierObjectLock
        objectLabel={xss}
        isFacilitator={false}
        defaultLockTier="unlocked"
        onLockTierChange={onLockTierChange}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
    expect(screen.getByTestId('lock-tier-facilitator')).toBeDisabled();
    fireEvent.click(screen.getByTestId('lock-tier-standard'));
    expect(onLockTierChange).toHaveBeenCalledWith('standard');

    rerender(
      <TwoTierObjectLock
        objectLabel={xss}
        disabled
        aria-label="Custom lock"
        onLockTierChange={onLockTierChange}
      />
    );
    expect(screen.getByTestId('lock-tier-standard')).toBeDisabled();
  });
});
