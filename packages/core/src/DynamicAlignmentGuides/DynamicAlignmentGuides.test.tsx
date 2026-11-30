import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { DynamicAlignmentGuides, type AlignmentCanvasObject } from './index';

describe('DynamicAlignmentGuides', () => {
  it('renders alignment hairlines, pixel gap badges, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(DynamicAlignmentGuides.displayName).toBe('DynamicAlignmentGuides');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            DynamicAlignmentGuides: { className: 'theme-guides', style: { opacity: '0.94' } },
          },
        }}
      >
        <DynamicAlignmentGuides ref={ref} className="local-guides" data-testid="guides-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('guides-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-dynamic-alignment-guides', 'theme-guides', 'local-guides');
    expect(screen.getByTestId('gap-badge-gap-h-obj-metrics')).toHaveTextContent('32px');
    expect(screen.getByTestId('gap-badge-gap-v-obj-chart')).toHaveTextContent('36px');
    expect(screen.getByRole('status')).toHaveTextContent('2 active guides · 2 gap badges');
  });

  it('nudges active object via buttons and IME-safe arrow keys', () => {
    const onNudge = vi.fn<(obj: AlignmentCanvasObject) => void>();
    const onActiveObjectChange = vi.fn<(id: string) => void>();

    render(
      <DynamicAlignmentGuides
        onNudge={onNudge}
        onActiveObjectChange={onActiveObjectChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Nudge right' }));
    expect(onNudge).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'obj-header', x: 36 }));

    fireEvent.click(screen.getByRole('button', { name: 'Nudge left' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nudge down' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nudge up' }));
    expect(onNudge).toHaveBeenCalledTimes(4);

    const headerObj = screen.getByTestId('align-obj-obj-header');
    fireEvent.keyDown(headerObj, { key: 'ArrowRight' });
    fireEvent.keyDown(headerObj, { key: 'ArrowLeft' });
    fireEvent.keyDown(headerObj, { key: 'ArrowDown' });
    fireEvent.keyDown(headerObj, { key: 'ArrowUp' });
    expect(onNudge).toHaveBeenCalledTimes(8);

    const composing = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true });
    Object.defineProperty(composing, 'isComposing', { value: true });
    fireEvent(headerObj, composing);
    expect(onNudge).toHaveBeenCalledTimes(8);

    fireEvent.click(screen.getByTestId('align-obj-obj-metrics'));
    expect(onActiveObjectChange).toHaveBeenCalledWith('obj-metrics');
  });

  it('handles empty objects, disabled state, hidden gap badges, and XSS labels', () => {
    const onNudge = vi.fn<(obj: AlignmentCanvasObject) => void>();
    const { rerender } = render(
      <DynamicAlignmentGuides objects={[]} showGapBadges={false} onNudge={onNudge} />
    );
    expect(screen.getByText('No objects')).toBeInTheDocument();

    const xss = '<img src=x onerror=alert(1)>';
    rerender(
      <DynamicAlignmentGuides
        objects={[{ id: 'x', label: xss, x: 10, y: 10, width: 100, height: 40 }]}
        disabled
        aria-label="Custom guides"
        onNudge={onNudge}
      />
    );
    expect(document.querySelector('img')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Nudge right' }));
    expect(onNudge).not.toHaveBeenCalled();
  });
});
