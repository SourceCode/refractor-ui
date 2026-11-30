import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { FrameOutlineDrawer, type BoardFrameOutlineItem } from './index';

describe('FrameOutlineDrawer', () => {
  it('renders frames, jumps camera on click, reorders up/down, and toggles drawer', () => {
    const ref = createRef<HTMLDivElement>();
    const onJumpToFrame = vi.fn<(f: BoardFrameOutlineItem) => void>();
    const onReorderFrames = vi.fn<(next: ReadonlyArray<BoardFrameOutlineItem>) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { FrameOutlineDrawer: { className: 'theme-frame-drawer' } } }}
      >
        <FrameOutlineDrawer
          ref={ref}
          onJumpToFrame={onJumpToFrame}
          onReorderFrames={onReorderFrames}
          data-testid="drawer-root"
        />
      </PrismThemeProvider>
    );

    expect(FrameOutlineDrawer.displayName).toBe('FrameOutlineDrawer');
    expect(ref.current).toBe(screen.getByTestId('drawer-root'));
    expect(screen.getByTestId('drawer-root')).toHaveClass('refractor-frame-outline-drawer', 'theme-frame-drawer');

    fireEvent.click(screen.getByRole('button', { name: /^2\. User Journey Map/i }));
    expect(onJumpToFrame).toHaveBeenCalledWith(expect.objectContaining({ id: 'frame-2' }));

    expect(screen.getByRole('button', { name: 'Move 1. Discovery & Goals up' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Move 4. Sprint Milestones down' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Move 2. User Journey Map up' }));
    expect(onReorderFrames).toHaveBeenCalledTimes(1);
    const reordered = onReorderFrames.mock.calls[0]?.[0];
    expect(reordered?.[0]?.id).toBe('frame-2');

    fireEvent.click(screen.getByRole('button', { name: 'Move 2. User Journey Map down' }));
    expect(onReorderFrames).toHaveBeenCalledTimes(2);

    fireEvent.click(screen.getByRole('button', { name: 'Collapse frames drawer' }));
    expect(screen.queryByRole('list')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Expand frames drawer' }));
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders empty state and escapes XSS frame titles', () => {
    const { rerender } = render(<FrameOutlineDrawer frames={[]} />);
    expect(screen.getByText(/No frames on this board yet/i)).toBeInTheDocument();

    const xss = '<img src=x onerror=alert(1)>';
    rerender(<FrameOutlineDrawer frames={[{ id: 'x', title: xss }]} />);
    expect(document.querySelector('img')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
  });
});
