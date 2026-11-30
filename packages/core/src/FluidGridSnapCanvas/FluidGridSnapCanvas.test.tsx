import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FluidGridSnapCanvas } from './FluidGridSnapCanvas';

describe('FluidGridSnapCanvas', () => {
  it('renders grid guides, toggles columns/grid/snap, and selects blocks', () => {
    const ref = createRef<HTMLDivElement>();
    const onColumnsChange = vi.fn();
    const onShowGridChange = vi.fn();
    const onSnapChange = vi.fn();
    const onSelectBlock = vi.fn();

    render(
      <FluidGridSnapCanvas
        ref={ref}
        onColumnsChange={onColumnsChange}
        onShowGridChange={onShowGridChange}
        onSnapChange={onSnapChange}
        onSelectBlock={onSelectBlock}
      />
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(FluidGridSnapCanvas.displayName).toBe('FluidGridSnapCanvas');
    expect(screen.getByTestId('fluid-grid-overlay')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '16c' }));
    expect(onColumnsChange).toHaveBeenCalledWith(16);

    fireEvent.click(screen.getByRole('button', { name: 'Grid On' }));
    expect(onShowGridChange).toHaveBeenCalledWith(false);
    expect(screen.queryByTestId('fluid-grid-overlay')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Snap' }));
    expect(onSnapChange).toHaveBeenCalledWith(false);

    fireEvent.click(screen.getByRole('button', { name: /Showcase Media/i }));
    expect(onSelectBlock).toHaveBeenCalledWith('hero-media');
  });

  it('renders custom children when provided', () => {
    render(
      <FluidGridSnapCanvas defaultShowGrid={false} columns={24}>
        <div data-testid="custom-canvas-child">Live Content</div>
      </FluidGridSnapCanvas>
    );
    expect(screen.getByTestId('custom-canvas-child')).toHaveTextContent('Live Content');
  });
});
