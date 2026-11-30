import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { FloatingCreationDock, type CreationToolId } from './index';

describe('FloatingCreationDock', () => {
  it('renders all 9 core tools, switches active tool, and supports horizontal orientation and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    const onToolSelect = vi.fn<(t: CreationToolId) => void>();

    const { rerender } = render(
      <PrismThemeProvider
        theme={{ components: { FloatingCreationDock: { className: 'theme-creation-dock' } } }}
      >
        <FloatingCreationDock ref={ref} onToolSelect={onToolSelect} data-testid="dock-root" />
      </PrismThemeProvider>
    );

    expect(FloatingCreationDock.displayName).toBe('FloatingCreationDock');
    expect(ref.current).toBe(screen.getByTestId('dock-root'));
    expect(screen.getByTestId('dock-root')).toHaveClass('refractor-floating-creation-dock', 'theme-creation-dock');
    expect(screen.getAllByRole('button')).toHaveLength(9);

    const stickyBtn = screen.getByRole('button', { name: /Sticky Note/i });
    fireEvent.click(stickyBtn);
    expect(onToolSelect).toHaveBeenCalledWith('sticky-note');
    expect(stickyBtn).toHaveAttribute('aria-pressed', 'true');

    rerender(<FloatingCreationDock orientation="horizontal" data-testid="dock-root" />);
    expect(screen.getByTestId('dock-root')).toHaveAttribute('aria-orientation', 'horizontal');
  });
});
