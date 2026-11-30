import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import {
  AffinityClusterAction,
  type AffinityClusterDimension,
  type AffinityClusterGroup,
} from './index';

describe('AffinityClusterAction', () => {
  it('renders defaults, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(AffinityClusterAction.displayName).toBe('AffinityClusterAction');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            AffinityClusterAction: { className: 'theme-affinity', style: { opacity: '0.95' } },
          },
        }}
      >
        <AffinityClusterAction ref={ref} className="local-affinity" data-testid="aff-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('aff-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-affinity-cluster-action', 'theme-affinity', 'local-affinity');
    expect(screen.getByTestId('affinity-scattered')).toBeInTheDocument();
  });

  it('clusters by color, tag, and sentiment and resets cleanly', () => {
    const onCluster =
      vi.fn<(groups: ReadonlyArray<AffinityClusterGroup>, dim: AffinityClusterDimension) => void>();
    const onDimensionChange = vi.fn<(dim: AffinityClusterDimension) => void>();

    render(
      <AffinityClusterAction
        onCluster={onCluster}
        onDimensionChange={onDimensionChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Cluster' }));
    expect(onCluster).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('affinity-groups')).toBeInTheDocument();
    expect(screen.getByTestId('affinity-group-emerald')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'By Tag' }));
    expect(onDimensionChange).toHaveBeenCalledWith('tag');
    expect(screen.getByTestId('affinity-group-UX')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'By Sentiment' }));
    expect(onDimensionChange).toHaveBeenCalledWith('sentiment');
    expect(screen.getByTestId('affinity-group-positive')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Scatter notes' }));
    expect(screen.getByTestId('affinity-scattered')).toBeInTheDocument();
  });

  it('handles empty notes, disabled state, and renders XSS text literally', () => {
    const onCluster =
      vi.fn<(groups: ReadonlyArray<AffinityClusterGroup>, dim: AffinityClusterDimension) => void>();
    const { rerender } = render(<AffinityClusterAction notes={[]} onCluster={onCluster} />);
    expect(screen.getByRole('button', { name: 'Cluster' })).toBeDisabled();

    const xss = '<script>window.__aff=1</script>';
    rerender(
      <AffinityClusterAction
        notes={[{ id: 'x', text: xss, color: 'amber', tag: 'Sec', sentiment: 'risk' }]}
        disabled
        aria-label="Custom cluster"
        onCluster={onCluster}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cluster' }));
    expect(onCluster).not.toHaveBeenCalled();
  });
});
