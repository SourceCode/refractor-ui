import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { FollowMeBroadcastControl, type BroadcastParticipant } from './index';

describe('FollowMeBroadcastControl', () => {
  it('renders participants, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(FollowMeBroadcastControl.displayName).toBe('FollowMeBroadcastControl');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            FollowMeBroadcastControl: { className: 'theme-follow', style: { opacity: '0.96' } },
          },
        }}
      >
        <FollowMeBroadcastControl ref={ref} className="local-follow" data-testid="follow-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('follow-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-follow-me-broadcast-control', 'theme-follow', 'local-follow');
    expect(screen.getByText('Elena Vance')).toBeInTheDocument();
  });

  it('toggles broadcast and follows/unfollows individual participants', () => {
    const onBroadcastingChange = vi.fn<(on: boolean) => void>();
    const onFollowParticipant = vi.fn<(p: BroadcastParticipant | null) => void>();

    render(
      <FollowMeBroadcastControl
        onBroadcastingChange={onBroadcastingChange}
        onFollowParticipant={onFollowParticipant}
      />
    );

    fireEvent.click(screen.getByTestId('broadcast-toggle-btn'));
    expect(onBroadcastingChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByTestId('broadcast-toggle-btn')).toHaveTextContent('Stop Broadcast');

    fireEvent.click(screen.getByTestId('follow-avatar-p1'));
    expect(onFollowParticipant).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'p1' }));
    expect(screen.getByTestId('broadcast-toggle-btn')).toHaveAttribute('aria-pressed', 'false');

    // Click same avatar again to unfollow
    fireEvent.click(screen.getByTestId('follow-avatar-p1'));
    expect(onFollowParticipant).toHaveBeenLastCalledWith(null);

    // Toggle broadcast on and off
    fireEvent.click(screen.getByTestId('broadcast-toggle-btn'));
    fireEvent.click(screen.getByTestId('broadcast-toggle-btn'));
    expect(onBroadcastingChange).toHaveBeenLastCalledWith(false);
  });

  it('blocks interactions when disabled and renders XSS participant names literally', () => {
    const onBroadcastingChange = vi.fn<(on: boolean) => void>();
    const xss = '<script>window.__follow=1</script>';
    render(
      <FollowMeBroadcastControl
        participants={[{ id: 'x', name: xss, initials: 'XS', viewportLabel: 'Frame 1' }]}
        disabled
        aria-label="Custom follow"
        onBroadcastingChange={onBroadcastingChange}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('broadcast-toggle-btn'));
    expect(onBroadcastingChange).not.toHaveBeenCalled();
  });
});
