import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { DotVotingSessionBar, type DotVotingResult } from './index';

describe('DotVotingSessionBar', () => {
  it('renders defaults, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(DotVotingSessionBar.displayName).toBe('DotVotingSessionBar');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            DotVotingSessionBar: { className: 'theme-voting', style: { opacity: '0.96' } },
          },
        }}
      >
        <DotVotingSessionBar ref={ref} className="local-voting" data-testid="vote-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('vote-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-dot-voting-session-bar', 'theme-voting', 'local-voting');
    expect(screen.getByTestId('votes-remaining')).toHaveTextContent('5 of 5 votes left');
  });

  it('casts and removes votes within voteLimit, views ranked results, and resets', () => {
    const onVoteChange = vi.fn<(r: ReadonlyArray<DotVotingResult>) => void>();
    const onShowResults = vi.fn<(r: ReadonlyArray<DotVotingResult>) => void>();

    render(
      <DotVotingSessionBar
        voteLimit={2}
        onVoteChange={onVoteChange}
        onShowResults={onShowResults}
      />
    );

    const addIdea3 = screen.getByRole('button', { name: 'Add vote to Offline CRDT Sync Queue' });
    const removeIdea3 = screen.getByRole('button', { name: 'Remove vote from Offline CRDT Sync Queue' });
    expect(removeIdea3).toBeDisabled();

    fireEvent.click(addIdea3);
    fireEvent.click(addIdea3);
    expect(screen.getByTestId('votes-remaining')).toHaveTextContent('0 of 2 votes left');
    expect(addIdea3).toBeDisabled();
    expect(screen.getByTestId('vote-count-idea-3')).toHaveTextContent('2 votes');

    fireEvent.click(removeIdea3);
    expect(screen.getByTestId('vote-count-idea-3')).toHaveTextContent('1 vote');

    fireEvent.click(screen.getByTestId('voting-results-btn'));
    expect(onShowResults).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('status')).toHaveTextContent('Top ranked:');

    // Toggle back to voting view
    fireEvent.click(screen.getByTestId('voting-results-btn'));
    expect(screen.getByRole('button', { name: 'Reset my votes' })).not.toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Reset my votes' }));
    expect(screen.getByTestId('votes-remaining')).toHaveTextContent('2 of 2 votes left');
  });

  it('blocks interactions when disabled and renders XSS labels literally', () => {
    const onVoteChange = vi.fn<(r: ReadonlyArray<DotVotingResult>) => void>();
    const xss = '<script>window.__vote=1</script>';
    render(
      <DotVotingSessionBar
        items={[{ id: 'x', label: xss }]}
        disabled
        aria-label="Custom voting"
        onVoteChange={onVoteChange}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: `Add vote to ${xss}` }));
    expect(onVoteChange).not.toHaveBeenCalled();
  });
});
