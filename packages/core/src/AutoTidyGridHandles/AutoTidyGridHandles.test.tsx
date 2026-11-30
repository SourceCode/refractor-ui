import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { AutoTidyGridHandles, type TidyGridSnapResult } from './index';

describe('AutoTidyGridHandles', () => {
  it('renders defaults with zero props, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(AutoTidyGridHandles.displayName).toBe('AutoTidyGridHandles');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            AutoTidyGridHandles: {
              className: 'theme-tidy',
              style: { opacity: '0.96' },
            },
          },
        }}
      >
        <AutoTidyGridHandles
          ref={ref}
          className="local-tidy"
          data-testid="tidy-root"
        />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('tidy-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-auto-tidy-grid-handles', 'theme-tidy', 'local-tidy');
    expect(root).toHaveStyle({ opacity: '0.96' });
    expect(screen.getByText('Hero Spec')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reset tidy layout' })).toBeDisabled();
  });

  it('snaps items into grid, adjusts columns and gaps, and scatters back', () => {
    const onTidySnap = vi.fn<(res: TidyGridSnapResult) => void>();
    const onColumnsChange = vi.fn<(cols: number) => void>();
    const onRowGapChange = vi.fn<(gap: number) => void>();
    const onColumnGapChange = vi.fn<(gap: number) => void>();

    render(
      <AutoTidyGridHandles
        onTidySnap={onTidySnap}
        onColumnsChange={onColumnsChange}
        onRowGapChange={onRowGapChange}
        onColumnGapChange={onColumnGapChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Tidy Up' }));
    expect(onTidySnap).toHaveBeenCalledWith({
      columns: 3,
      rowGap: 16,
      columnGap: 16,
      itemCount: 6,
    });
    expect(screen.getByTestId('tidy-item-card-1')).toHaveAttribute('data-snapped', 'true');

    fireEvent.click(screen.getByRole('button', { name: '4 col' }));
    expect(onColumnsChange).toHaveBeenCalledWith(4);

    fireEvent.change(screen.getByLabelText('Row Gap'), { target: { value: '28' } });
    expect(onRowGapChange).toHaveBeenCalledWith(28);

    fireEvent.change(screen.getByLabelText('Column Gap'), { target: { value: '32' } });
    expect(onColumnGapChange).toHaveBeenCalledWith(32);

    fireEvent.click(screen.getByRole('button', { name: 'Reset tidy layout' }));
    expect(screen.getByTestId('tidy-item-card-1')).toHaveAttribute('data-snapped', 'false');
    expect(screen.getByRole('status')).toHaveTextContent('Restored freeform item offsets');
  });

  it('handles empty items, disabled state, and renders XSS labels literally', () => {
    const onTidySnap = vi.fn<(res: TidyGridSnapResult) => void>();
    const { rerender } = render(<AutoTidyGridHandles items={[]} onTidySnap={onTidySnap} />);
    expect(screen.getByRole('button', { name: 'Tidy Up' })).toBeDisabled();
    expect(screen.getByText(/Select two or more objects/i)).toBeInTheDocument();

    const xss = '<script>window.__tidy=1</script>';
    rerender(
      <AutoTidyGridHandles
        items={[{ id: 'x', label: xss }]}
        disabled
        aria-label="Custom tidy controls"
        onTidySnap={onTidySnap}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tidy Up' }));
    fireEvent.click(screen.getByRole('button', { name: '2 col' }));
    expect(onTidySnap).not.toHaveBeenCalled();
  });
});
