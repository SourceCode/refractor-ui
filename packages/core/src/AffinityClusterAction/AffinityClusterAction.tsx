'use client';

import { useCallback, useId, useMemo, useState } from 'react';
import { Layers, RotateCcw, Sparkles } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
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

export type AffinityClusterDimension = 'color' | 'tag' | 'sentiment';

export interface AffinityStickyNote {
  id: string;
  text: string;
  color: 'amber' | 'cyan' | 'emerald' | 'rose';
  tag: string;
  sentiment: 'positive' | 'neutral' | 'risk';
}

export interface AffinityClusterGroup {
  key: string;
  label: string;
  notes: ReadonlyArray<AffinityStickyNote>;
}

export interface AffinityClusterActionProps extends BaseProps<HTMLDivElement> {
  /** Sticky notes to organize into labeled clusters. */
  notes?: ReadonlyArray<AffinityStickyNote>;
  /** Controlled clustering dimension (`color`, `tag`, `sentiment`). */
  dimension?: AffinityClusterDimension;
  /** Initial uncontrolled clustering dimension (defaults to `'color'`). */
  defaultDimension?: AffinityClusterDimension;
  /** Callback when the clustering dimension changes. */
  onDimensionChange?: (dimension: AffinityClusterDimension) => void;
  /** Controlled clustered state (`true` = grouped, `false` = scattered). */
  clustered?: boolean;
  /** Initial uncontrolled clustered state (defaults to `false`). */
  defaultClustered?: boolean;
  /** Callback invoked when clustering is applied. */
  onCluster?: (groups: ReadonlyArray<AffinityClusterGroup>, dimension: AffinityClusterDimension) => void;
  /** Disables clustering controls. */
  disabled?: boolean;
}

const DEFAULT_NOTES: ReadonlyArray<AffinityStickyNote> = [
  { id: 'n1', text: 'Faster onboarding checklist', color: 'emerald', tag: 'UX', sentiment: 'positive' },
  { id: 'n2', text: 'Keyboard focus trap on modal', color: 'rose', tag: 'A11y', sentiment: 'risk' },
  { id: 'n3', text: 'Live token preview is crisp', color: 'emerald', tag: 'UX', sentiment: 'positive' },
  { id: 'n4', text: 'Need offline sync retry queue', color: 'amber', tag: 'Infra', sentiment: 'neutral' },
  { id: 'n5', text: 'High-contrast border audit', color: 'rose', tag: 'A11y', sentiment: 'risk' },
  { id: 'n6', text: 'Export SVG diagram presets', color: 'cyan', tag: 'Infra', sentiment: 'positive' },
];

const DIMENSIONS: ReadonlyArray<{ id: AffinityClusterDimension; label: string }> = [
  { id: 'color', label: 'By Color' },
  { id: 'tag', label: 'By Tag' },
  { id: 'sentiment', label: 'By Sentiment' },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('affinity-cluster-action');

function getColorBorderToken(color: AffinityStickyNote['color']): string {
  switch (color) {
    case 'emerald':
      return 'var(--prism-success-main)';
    case 'rose':
      return 'var(--prism-error-main)';
    case 'amber':
      return 'var(--prism-warning-main)';
    case 'cyan':
      return 'var(--prism-info-main)';
  }
}

function getGroupKey(note: AffinityStickyNote, dim: AffinityClusterDimension): string {
  switch (dim) {
    case 'color':
      return note.color;
    case 'tag':
      return note.tag;
    case 'sentiment':
      return note.sentiment;
  }
}

function AffinityClusterActionInner({
  notes = DEFAULT_NOTES,
  dimension,
  defaultDimension = 'color',
  onDimensionChange,
  clustered,
  defaultClustered = false,
  onCluster,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: AffinityClusterActionProps) {
  const override = useComponentOverride('AffinityClusterAction');
  const headingId = useId();

  const [activeDim, setActiveDim] = useControllableState<AffinityClusterDimension>({
    value: dimension,
    defaultValue: defaultDimension,
    onChange: onDimensionChange,
  });

  const [isClustered, setIsClustered] = useControllableState<boolean>({
    value: clustered,
    defaultValue: defaultClustered,
  });

  const [statusMessage, setStatusMessage] = useState<string>('');

  const groups = useMemo<ReadonlyArray<AffinityClusterGroup>>(() => {
    const map = new Map<string, AffinityStickyNote[]>();
    for (const note of notes) {
      const key = getGroupKey(note, activeDim);
      const bucket = map.get(key);
      if (bucket) {
        bucket.push(note);
      } else {
        map.set(key, [note]);
      }
    }
    const result: AffinityClusterGroup[] = [];
    map.forEach((bucket, key) => {
      result.push({
        key,
        label: key.charAt(0).toUpperCase() + key.slice(1),
        notes: bucket,
      });
    });
    return result;
  }, [activeDim, notes]);

  const handleClusterNow = useCallback(() => {
    if (disabled || notes.length === 0) {
      return;
    }
    setIsClustered(true);
    setStatusMessage(`Clustered ${notes.length} notes into ${groups.length} groups by ${activeDim}`);
    onCluster?.(groups, activeDim);
  }, [activeDim, disabled, groups, notes.length, onCluster, setIsClustered]);

  const handleUncluster = useCallback(() => {
    if (disabled) {
      return;
    }
    setIsClustered(false);
    setStatusMessage('Returned sticky notes to scattered canvas view');
  }, [disabled, setIsClustered]);

  const merged = mergeProps({
    themeTarget: themeProps('AffinityClusterAction', {
      dimension: activeDim,
      clustered: isClustered,
      disabled,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab flex flex-col gap-3.5 p-4 w-full max-w-full min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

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
            <Layers className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Affinity Cluster Action
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {notes.length} sticky notes · {isClustered ? `${groups.length} clusters` : 'Unclustered'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div role="group" aria-label="Cluster dimension" className="prism-well p-1 rounded-full inline-flex items-center gap-1">
            {DIMENSIONS.map((item) => {
              const active = activeDim === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={disabled}
                  aria-pressed={active}
                  onClick={() => {
                    setActiveDim(item.id);
                    setIsClustered(true);
                  }}
                  className={cx(
                    'prism-focus-ring h-7 px-2.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
                    active ? 'prism-crystal' : 'border-transparent'
                  )}
                  style={{
                    color: active ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
                    borderColor: active ? 'var(--prism-primary-main)' : 'transparent',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={disabled || notes.length === 0}
            onClick={handleClusterNow}
            className="prism-btn-primary prism-focus-ring h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Cluster</span>
          </button>

          <button
            type="button"
            disabled={disabled || !isClustered}
            onClick={handleUncluster}
            aria-label="Scatter notes"
            className="prism-btn-secondary prism-focus-ring h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="prism-well rounded-xl p-3 border" style={STYLE_BORDER_DIVIDER}>
        {notes.length === 0 ? (
          <p className="text-xs text-center py-6" style={STYLE_TEXT_SECONDARY}>
            No sticky notes selected for clustering.
          </p>
        ) : isClustered ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" data-testid="affinity-groups">
            {groups.map((group) => (
              <div
                key={group.key}
                data-testid={`affinity-group-${group.key}`}
                className="prism-crystal rounded-xl p-2.5 border flex flex-col gap-2"
                style={STYLE_BORDER_DIVIDER}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
                    {group.label}
                  </span>
                  <span className="text-[11px] font-mono tabular-nums" style={STYLE_TEXT_SECONDARY}>
                    {group.notes.length}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {group.notes.map((note) => (
                    <div
                      key={note.id}
                      className="prism-well rounded-lg px-2.5 py-1.5 text-xs border-l-2"
                      style={{
                        borderLeftColor: getColorBorderToken(note.color),
                        color: 'var(--prism-text-primary)',
                      }}
                    >
                      {note.text}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2" data-testid="affinity-scattered">
            {notes.map((note) => (
              <div
                key={note.id}
                className="prism-crystal rounded-lg px-2.5 py-1.5 text-xs border-l-2"
                style={{
                  borderLeftColor: getColorBorderToken(note.color),
                  color: 'var(--prism-text-primary)',
                }}
              >
                {note.text}
              </div>
            ))}
          </div>
        )}
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {statusMessage || `Ready to cluster ${notes.length} notes by ${activeDim}`}
      </div>
    </div>
  );
}

export const AffinityClusterAction = /*#__PURE__*/ memoWithDisplayName(
  AffinityClusterActionInner,
  'AffinityClusterAction'
);
