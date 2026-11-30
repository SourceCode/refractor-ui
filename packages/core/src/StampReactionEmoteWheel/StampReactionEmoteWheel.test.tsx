import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import {
  StampReactionEmoteWheel,
  type PlacedStamp,
  type StampEmoteKind,
  type WheelMode,
} from './index';

describe('StampReactionEmoteWheel', () => {
  it('renders radial wheel, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(StampReactionEmoteWheel.displayName).toBe('StampReactionEmoteWheel');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            StampReactionEmoteWheel: { className: 'theme-wheel', style: { opacity: '0.96' } },
          },
        }}
      >
        <StampReactionEmoteWheel ref={ref} className="local-wheel" data-testid="wheel-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('wheel-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-stamp-reaction-emote-wheel', 'theme-wheel', 'local-wheel');
    expect(screen.getByTestId('radial-wheel')).toBeInTheDocument();
  });

  it('drops persistent stamps, clears them, and switches to ephemeral burst mode', () => {
    const onDropStamp = vi.fn<(s: PlacedStamp) => void>();
    const onTriggerBurst = vi.fn<(kind: StampEmoteKind, label: string) => void>();
    const onModeChange = vi.fn<(m: WheelMode) => void>();

    render(
      <StampReactionEmoteWheel
        onDropStamp={onDropStamp}
        onTriggerBurst={onTriggerBurst}
        onModeChange={onModeChange}
      />
    );

    fireEvent.click(screen.getByTestId('wheel-emote-plus-one'));
    fireEvent.click(screen.getByTestId('wheel-emote-check'));
    expect(onDropStamp).toHaveBeenCalledTimes(2);
    expect(screen.getByTestId('placed-stamps-tray')).toHaveTextContent('+1');
    expect(screen.getByTestId('placed-stamps-tray')).toHaveTextContent('Checkmark');

    fireEvent.click(screen.getByRole('button', { name: 'Clear stamps' }));
    expect(screen.getByTestId('placed-stamps-tray')).toHaveTextContent('Pick any radial emote');

    fireEvent.click(screen.getByTestId('wheel-mode-burst'));
    expect(onModeChange).toHaveBeenCalledWith('burst');
    fireEvent.click(screen.getByTestId('wheel-emote-star'));
    expect(onTriggerBurst).toHaveBeenCalledWith('star', 'Highlight');
    expect(screen.getByRole('status')).toHaveTextContent('Triggered Highlight reaction burst!');

    fireEvent.click(screen.getByTestId('wheel-mode-stamp'));
    expect(onModeChange).toHaveBeenLastCalledWith('stamp');
  });

  it('blocks interactions when disabled', () => {
    const onDropStamp = vi.fn<(s: PlacedStamp) => void>();
    render(
      <StampReactionEmoteWheel
        disabled
        aria-label="Custom wheel"
        onDropStamp={onDropStamp}
      />
    );
    fireEvent.click(screen.getByTestId('wheel-emote-question'));
    expect(onDropStamp).not.toHaveBeenCalled();
  });
});
