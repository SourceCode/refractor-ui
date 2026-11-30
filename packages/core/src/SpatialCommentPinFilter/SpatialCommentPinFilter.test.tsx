import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import {
  SpatialCommentPinFilter,
  type CommentPinFilterKind,
  type SpatialCommentPin,
} from './index';

describe('SpatialCommentPinFilter', () => {
  it('renders unresolved pins by default, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(SpatialCommentPinFilter.displayName).toBe('SpatialCommentPinFilter');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            SpatialCommentPinFilter: { className: 'theme-pins', style: { opacity: '0.96' } },
          },
        }}
      >
        <SpatialCommentPinFilter ref={ref} className="local-pins" data-testid="pins-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('pins-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-spatial-comment-pin-filter', 'theme-pins', 'local-pins');
    expect(screen.getByTestId('comment-pin-pin-1')).toBeInTheDocument();
    expect(screen.queryByTestId('comment-pin-pin-3')).not.toBeInTheDocument();
  });

  it('filters across unresolved, @mentions, and resolved and selects pins', () => {
    const onFilterChange = vi.fn<(f: CommentPinFilterKind) => void>();
    const onSelectPin = vi.fn<(pin: SpatialCommentPin) => void>();

    render(
      <SpatialCommentPinFilter
        onFilterChange={onFilterChange}
        onSelectPin={onSelectPin}
      />
    );

    fireEvent.click(screen.getByTestId('comment-pin-pin-2'));
    expect(onSelectPin).toHaveBeenCalledWith(expect.objectContaining({ id: 'pin-2' }));
    expect(screen.getByTestId('selected-pin-card')).toHaveTextContent('Devon');

    fireEvent.click(screen.getByTestId('pin-filter-mentions'));
    expect(onFilterChange).toHaveBeenLastCalledWith('mentions');
    expect(screen.getByTestId('comment-pin-pin-1')).toBeInTheDocument();
    expect(screen.getByTestId('comment-pin-pin-3')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('pin-filter-resolved'));
    expect(onFilterChange).toHaveBeenLastCalledWith('resolved');
    expect(screen.getByTestId('comment-pin-pin-3')).toBeInTheDocument();
    expect(screen.queryByTestId('comment-pin-pin-1')).not.toBeInTheDocument();
  });

  it('handles empty pin sets, disabled state, and renders XSS pin text literally', () => {
    const onSelectPin = vi.fn<(pin: SpatialCommentPin) => void>();
    const { rerender } = render(<SpatialCommentPinFilter pins={[]} onSelectPin={onSelectPin} />);
    expect(screen.getByText('No comment pins match this filter.')).toBeInTheDocument();

    const xss = '<script>window.__pin=1</script>';
    rerender(
      <SpatialCommentPinFilter
        pins={[{ id: 'x', author: 'Eve', body: xss, xPercent: 50, yPercent: 50, resolved: false }]}
        disabled
        aria-label="Custom pins"
        onSelectPin={onSelectPin}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByTestId('selected-pin-card')).toHaveTextContent(xss);
    fireEvent.click(screen.getByTestId('comment-pin-x'));
    expect(onSelectPin).not.toHaveBeenCalled();
  });
});
