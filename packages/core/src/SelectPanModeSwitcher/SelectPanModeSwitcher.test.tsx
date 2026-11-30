import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { SelectPanModeSwitcher, type CanvasInteractionMode } from './index';

describe('SelectPanModeSwitcher', () => {
  it('renders defaults, switches between Select and Pan, and forwards ref/theme override', () => {
    const ref = createRef<HTMLDivElement>();
    const onModeChange = vi.fn<(mode: CanvasInteractionMode) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { SelectPanModeSwitcher: { className: 'theme-mode-switcher' } } }}
      >
        <SelectPanModeSwitcher ref={ref} onModeChange={onModeChange} data-testid="switcher-root" />
      </PrismThemeProvider>
    );

    expect(SelectPanModeSwitcher.displayName).toBe('SelectPanModeSwitcher');
    expect(ref.current).toBe(screen.getByTestId('switcher-root'));
    expect(screen.getByTestId('switcher-root')).toHaveClass('refractor-select-pan-mode-switcher', 'theme-mode-switcher');

    const selectBtn = screen.getByRole('button', { name: /Select/i });
    const panBtn = screen.getByRole('button', { name: /Pan/i });
    expect(selectBtn).toHaveAttribute('aria-pressed', 'true');
    expect(panBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(panBtn);
    expect(onModeChange).toHaveBeenCalledWith('pan');
    expect(panBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(selectBtn);
    expect(onModeChange).toHaveBeenLastCalledWith('select');
  });

  it('activates temporary Spacebar pan cue and ignores Space inside text inputs or when disabled', () => {
    const { rerender } = render(
      <div>
        <input aria-label="Text input" />
        <SelectPanModeSwitcher />
      </div>
    );

    const cue = screen.getByTestId('spacebar-pan-cue');
    expect(cue).toHaveTextContent('Hold Space to Pan');

    // Spacebar inside input is ignored
    const input = screen.getByLabelText('Text input');
    fireEvent.keyDown(input, { code: 'Space' });
    expect(cue).toHaveTextContent('Hold Space to Pan');

    // Window Spacebar activates temporary pan
    fireEvent.keyDown(window, { code: 'Space' });
    expect(cue).toHaveTextContent('Space Panning');

    fireEvent.keyUp(window, { code: 'Space' });
    expect(cue).toHaveTextContent('Hold Space to Pan');

    // Disabled spacebar pan hides cue
    rerender(<SelectPanModeSwitcher enableSpacebarPan={false} />);
    expect(screen.queryByTestId('spacebar-pan-cue')).toBeNull();
  });
});
