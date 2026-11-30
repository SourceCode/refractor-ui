'use client';

import { useCallback, useId, useMemo, useState } from 'react';
import { Award, Minus, Plus, RotateCcw, Vote } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface DotVotingItem {
  id: string;
  label: string;
  initialVotes?: number;
}

export interface DotVotingResult {
  itemId: string;
  label: string;
  votes: number;
}

export interface DotVotingSessionBarProps extends BaseProps<HTMLDivElement> {
  /** Candidate items participating in the dot-voting round. */
  items?: ReadonlyArray<DotVotingItem>;
  /** Maximum votes each participant can cast (defaults to `5`). */
  voteLimit?: number;
  /** Callback fired whenever a vote is added or removed. */
  onVoteChange?: (results: ReadonlyArray<DotVotingResult>) => void;
  /** Callback invoked when facilitator toggles ranked results view. */
  onShowResults?: (ranked: ReadonlyArray<DotVotingResult>) => void;
  /** Disables casting or clearing votes. */
  disabled?: boolean;
}

const DEFAULT_ITEMS: ReadonlyArray<DotVotingItem> = [
  { id: 'idea-1', label: 'Live Token Studio Export', initialVotes: 2 },
  { id: 'idea-2', label: 'Spatial Minimap Bookmarks', initialVotes: 1 },
  { id: 'idea-3', label: 'Offline CRDT Sync Queue', initialVotes: 0 },
  { id: 'idea-4', label: 'Voice Cursor Presence', initialVotes: 1 },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('dot-voting-session-bar');

function DotVotingSessionBarInner({
  items = DEFAULT_ITEMS,
  voteLimit = 5,
  onVoteChange,
  onShowResults,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: DotVotingSessionBarProps) {
  const override = useComponentOverride('DotVotingSessionBar');
  const headingId = useId();

  const [userVotes, setUserVotes] = useState<Readonly<Record<string, number>>>({});
  const [showResults, setShowResults] = useState<boolean>(false);

  const usedVotes = useMemo<number>(() => {
    let sum = 0;
    for (const item of items) {
      sum += userVotes[item.id] ?? 0;
    }
    return sum;
  }, [items, userVotes]);

  const remainingVotes = Math.max(0, voteLimit - usedVotes);

  const results = useMemo<ReadonlyArray<DotVotingResult>>(
    () =>
      items.map((item) => ({
        itemId: item.id,
        label: item.label,
        votes: (item.initialVotes ?? 0) + (userVotes[item.id] ?? 0),
      })),
    [items, userVotes]
  );

  const rankedResults = useMemo<ReadonlyArray<DotVotingResult>>(
    () => [...results].sort((a, b) => b.votes - a.votes),
    [results]
  );

  const adjustVote = useCallback(
    (itemId: string, delta: 1 | -1) => {
      if (disabled) {
        return;
      }
      const currentForItem = userVotes[itemId] ?? 0;
      if (delta === 1 && remainingVotes <= 0) {
        return;
      }
      if (delta === -1 && currentForItem <= 0) {
        return;
      }
      const nextMap: Record<string, number> = {
        ...userVotes,
        [itemId]: currentForItem + delta,
      };
      setUserVotes(nextMap);
      const nextResults: DotVotingResult[] = items.map((item) => ({
        itemId: item.id,
        label: item.label,
        votes: (item.initialVotes ?? 0) + (nextMap[item.id] ?? 0),
      }));
      onVoteChange?.(nextResults);
    },
    [disabled, items, onVoteChange, remainingVotes, userVotes]
  );

  const handleResetVotes = useCallback(() => {
    if (disabled) {
      return;
    }
    setUserVotes({});
    setShowResults(false);
    onVoteChange?.(
      items.map((item) => ({
        itemId: item.id,
        label: item.label,
        votes: item.initialVotes ?? 0,
      }))
    );
  }, [disabled, items, onVoteChange]);

  const handleToggleResults = useCallback(() => {
    if (disabled) {
      return;
    }
    const next = !showResults;
    setShowResults(next);
    if (next) {
      onShowResults?.(rankedResults);
    }
  }, [disabled, onShowResults, rankedResults, showResults]);

  const merged = mergeProps({
    themeTarget: themeProps('DotVotingSessionBar', {
      showResults,
      exhausted: remainingVotes === 0,
      disabled,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab flex flex-col gap-3 p-4 w-full max-w-full min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  const displayList = showResults ? rankedResults : results;

  return (
    <div
      ref={ref}
      role="region"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : headingId}
      {...rest}
      {...merged}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            <Vote className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Dot Voting Session
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY} data-testid="votes-remaining">
              {remainingVotes} of {voteLimit} votes left
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={disabled}
            aria-pressed={showResults}
            data-testid="voting-results-btn"
            onClick={handleToggleResults}
            className={cx(
              showResults ? 'prism-btn-primary' : 'prism-btn-secondary',
              'prism-focus-ring h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            <Award aria-hidden="true" className="w-3.5 h-3.5" />
            <span>{showResults ? 'Back to Voting' : 'Ranked Results'}</span>
          </button>

          <button
            type="button"
            disabled={disabled || usedVotes === 0}
            aria-label="Reset my votes"
            onClick={handleResetVotes}
            className="prism-btn-secondary prism-focus-ring h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div className="prism-well rounded-xl p-2.5 flex flex-col gap-2 border" style={STYLE_BORDER_DIVIDER}>
        {displayList.map((entry, idx) => {
          const myCount = userVotes[entry.itemId] ?? 0;
          const isWinner = showResults && idx === 0 && entry.votes > 0;
          return (
            <div
              key={entry.itemId}
              data-testid={`vote-row-${entry.itemId}`}
              className="prism-crystal rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2 border"
              style={{
                borderColor: isWinner ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
              }}
            >
              <div className="flex items-center gap-2 min-w-0">
                {showResults && (
                  <span
                    className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: isWinner
                        ? 'var(--prism-primary-main)'
                        : 'color-mix(in srgb, var(--prism-divider) 60%, transparent)',
                      color: isWinner
                        ? 'var(--prism-primary-contrast)'
                        : 'var(--prism-text-secondary)',
                    }}
                  >
                    #{idx + 1}
                  </span>
                )}
                <span className="text-xs font-medium truncate" style={STYLE_TEXT_PRIMARY}>
                  {entry.label}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  data-testid={`vote-count-${entry.itemId}`}
                  className="text-xs font-mono font-semibold tabular-nums"
                  style={STYLE_PRIMARY_MAIN}
                >
                  {entry.votes} {entry.votes === 1 ? 'vote' : 'votes'}
                </span>

                {!showResults && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={disabled || myCount <= 0}
                      aria-label={`Remove vote from ${entry.label}`}
                      onClick={() => adjustVote(entry.itemId, -1)}
                      className="prism-btn-secondary prism-focus-ring w-7 h-7 inline-flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Minus aria-hidden="true" className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={disabled || remainingVotes <= 0}
                      aria-label={`Add vote to ${entry.label}`}
                      onClick={() => adjustVote(entry.itemId, 1)}
                      className="prism-btn-primary prism-focus-ring w-7 h-7 inline-flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus aria-hidden="true" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {showResults && rankedResults[0]
          ? `Top ranked: ${rankedResults[0].label} (${rankedResults[0].votes} votes)`
          : `${usedVotes} cast · ${remainingVotes} remaining`}
      </div>
    </div>
  );
}

export const DotVotingSessionBar = /*#__PURE__*/ memoWithDisplayName(
  DotVotingSessionBarInner,
  'DotVotingSessionBar'
);
