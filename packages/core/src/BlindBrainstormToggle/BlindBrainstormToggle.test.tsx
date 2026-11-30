import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { BlindBrainstormToggle } from './index';

describe('BlindBrainstormToggle', () => {
  it('obscures peer stickies by default, preserves own sticky, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(BlindBrainstormToggle.displayName).toBe('BlindBrainstormToggle');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            BlindBrainstormToggle: { className: 'theme-blind', style: { opacity: '0.96' } },
          },
        }}
      >
        <BlindBrainstormToggle ref={ref} className="local-blind" data-testid="blind-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('blind-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-blind-brainstorm-toggle', 'theme-blind', 'local-blind');
    expect(screen.getByTestId('brainstorm-sticky-s1')).toHaveAttribute('data-obscured', 'false');
    expect(screen.getByTestId('brainstorm-sticky-s2')).toHaveAttribute('data-obscured', 'true');
    expect(screen.queryByText('Ship keyboard-first frame presentation mode')).not.toBeInTheDocument();
  });

  it('reveals all stickies via Reveal All and toggles back via switch', () => {
    const onBlindModeChange = vi.fn<(blind: boolean) => void>();
    const onRevealAll = vi.fn<() => void>();

    render(
      <BlindBrainstormToggle
        onBlindModeChange={onBlindModeChange}
        onRevealAll={onRevealAll}
      />
    );

    fireEvent.click(screen.getByTestId('reveal-all-btn'));
    expect(onRevealAll).toHaveBeenCalledTimes(1);
    expect(onBlindModeChange).toHaveBeenLastCalledWith(false);
    expect(screen.getByText('Ship keyboard-first frame presentation mode')).toBeInTheDocument();
    expect(screen.getByTestId('reveal-all-btn')).toBeDisabled();

    fireEvent.click(screen.getByTestId('blind-mode-switch'));
    expect(onBlindModeChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByTestId('brainstorm-sticky-s2')).toHaveAttribute('data-obscured', 'true');
  });

  it('blocks interactions when disabled and renders XSS text literally when revealed', () => {
    const onRevealAll = vi.fn<() => void>();
    const xss = '<script>window.__blind=1</script>';
    render(
      <BlindBrainstormToggle
        stickies={[{ id: 'x', author: 'A', text: xss, isOwn: true }]}
        disabled
        aria-label="Custom blind toggle"
        onRevealAll={onRevealAll}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('reveal-all-btn'));
    expect(onRevealAll).not.toHaveBeenCalled();
  });
});
