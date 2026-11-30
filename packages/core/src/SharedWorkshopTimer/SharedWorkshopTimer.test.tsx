import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { SharedWorkshopTimer } from './index';

describe('SharedWorkshopTimer', () => {
  it('renders formatted countdown, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(SharedWorkshopTimer.displayName).toBe('SharedWorkshopTimer');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            SharedWorkshopTimer: { className: 'theme-timer', style: { opacity: '0.96' } },
          },
        }}
      >
        <SharedWorkshopTimer ref={ref} className="local-timer" data-testid="timer-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('timer-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-shared-workshop-timer', 'theme-timer', 'local-timer');
    expect(screen.getByTestId('timer-readout')).toHaveTextContent('05:00');
  });

  it('starts, counts down to completion, adds +1m/+5m, resets, and toggles ambient music', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn<() => void>();
    const onMusicChange = vi.fn<(on: boolean) => void>();

    render(
      <SharedWorkshopTimer
        initialSeconds={2}
        onComplete={onComplete}
        onMusicChange={onMusicChange}
      />
    );

    fireEvent.click(screen.getByTestId('timer-toggle-btn'));
    expect(screen.getByTestId('timer-toggle-btn')).toHaveTextContent('Pause');

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByTestId('timer-readout')).toHaveTextContent('00:00');
    expect(onComplete).toHaveBeenCalledTimes(1);

    // Restarting from 00:00 restores initial duration
    fireEvent.click(screen.getByTestId('timer-toggle-btn'));
    fireEvent.click(screen.getByTestId('timer-toggle-btn'));

    fireEvent.click(screen.getByRole('button', { name: '+1m' }));
    fireEvent.click(screen.getByRole('button', { name: '+5m' }));
    expect(screen.getByTestId('timer-readout')).toHaveTextContent('07:00');

    fireEvent.click(screen.getByRole('button', { name: 'Reset timer' }));
    expect(screen.getByTestId('timer-readout')).toHaveTextContent('00:02');

    fireEvent.click(screen.getByTestId('timer-music-btn'));
    expect(onMusicChange).toHaveBeenCalledWith(true);
    expect(screen.getByTestId('timer-music-btn')).toHaveAttribute('aria-pressed', 'true');
    vi.useRealTimers();
  });

  it('blocks controls when disabled', () => {
    const onRunningChange = vi.fn<(on: boolean) => void>();
    render(
      <SharedWorkshopTimer
        disabled
        aria-label="Custom workshop timer"
        onRunningChange={onRunningChange}
      />
    );
    fireEvent.click(screen.getByTestId('timer-toggle-btn'));
    expect(onRunningChange).not.toHaveBeenCalled();
  });
});
