import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { MindMapBranchNode, type MindMapNodeItem } from './index';

describe('MindMapBranchNode', () => {
  it('spawns root children, sub-children, and sibling branches, and forwards ref/override', () => {
    const ref = createRef<HTMLDivElement>();
    const onTreeChange = vi.fn<(next: MindMapNodeItem) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { MindMapBranchNode: { className: 'theme-mindmap' } } }}
      >
        <MindMapBranchNode ref={ref} onTreeChange={onTreeChange} data-testid="mindmap-root" />
      </PrismThemeProvider>
    );

    expect(MindMapBranchNode.displayName).toBe('MindMapBranchNode');
    expect(ref.current).toBe(screen.getByTestId('mindmap-root'));
    expect(screen.getByTestId('mindmap-root')).toHaveClass('refractor-mind-map-branch-node', 'theme-mindmap');

    fireEvent.click(screen.getByRole('button', { name: 'Add child branch to Q4 Launch Plan' }));
    expect(onTreeChange).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Branch 3')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Add child to Design System' }));
    expect(screen.getByText('Sub-idea 1')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Add sibling after Design System' }));
    expect(screen.getByText(/Sibling 4/)).toBeInTheDocument();
  });
});
