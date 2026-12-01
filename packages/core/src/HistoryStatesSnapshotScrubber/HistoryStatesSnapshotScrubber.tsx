'use client';

import { useState } from 'react';
import { Brush, Camera, History, Redo2, Undo2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BORDER_DIVIDER,
  STYLE_BORDER_PRIMARY,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_DISABLED,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface HistoryStateEntry {
  id: string;
  label: string;
  timestamp?: string;
}

export interface HistorySnapshotEntry {
  id: string;
  label: string;
  basedOnStateId: string;
}

type HistoryStatesSnapshotScrubberBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface HistoryStatesSnapshotScrubberProps extends HistoryStatesSnapshotScrubberBaseProps {
  /** Controlled chronological edit states. */
  states?: ReadonlyArray<HistoryStateEntry>;
  /** Initial edit states for uncontrolled mode. */
  defaultStates?: ReadonlyArray<HistoryStateEntry>;
  /** Controlled top-pinned snapshots. */
  snapshots?: ReadonlyArray<HistorySnapshotEntry>;
  /** Initial top-pinned snapshots for uncontrolled mode. */
  defaultSnapshots?: ReadonlyArray<HistorySnapshotEntry>;
  /** Controlled active index into states. */
  activeIndex?: number;
  /** Initial active index (defaults to last state). */
  defaultActiveIndex?: number;
  /** Controlled History Brush source ID (state or snapshot ID). */
  brushSourceId?: string | null;
  /** Initial History Brush source ID. */
  defaultBrushSourceId?: string | null;
  /** Fired when user scrubs, undoes, or redoes to a history state. */
  onSelectState?: (index: number, state: HistoryStateEntry) => void;
  /** Fired when user takes a new snapshot from the active state. */
  onTakeSnapshot?: (snapshot: HistorySnapshotEntry) => void;
  /** Fired when the History Brush source marker is toggled. */
  onBrushSourceChange?: (sourceId: string | null) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('history-states-snapshot-scrubber');

const DEFAULT_STATES: ReadonlyArray<HistoryStateEntry> = [
  { id: 'st-1', label: 'Open Document', timestamp: '10:01' },
  { id: 'st-2', label: 'Curves Adjustment', timestamp: '10:03' },
  { id: 'st-3', label: 'Gaussian Blur (2.4px)', timestamp: '10:05' },
  { id: 'st-4', label: 'Layer Mask Paint', timestamp: '10:07' },
  { id: 'st-5', label: 'Optical Vignette', timestamp: '10:09' },
];

const DEFAULT_SNAPSHOTS: ReadonlyArray<HistorySnapshotEntry> = [
  { id: 'snap-1', label: 'Initial Import', basedOnStateId: 'st-1' },
];

function HistoryStatesSnapshotScrubberInner({
  states: controlledStates,
  defaultStates = DEFAULT_STATES,
  snapshots: controlledSnapshots,
  defaultSnapshots = DEFAULT_SNAPSHOTS,
  activeIndex: controlledIndex,
  defaultActiveIndex,
  brushSourceId: controlledBrushId,
  defaultBrushSourceId = 'snap-1',
  onSelectState,
  onTakeSnapshot,
  onBrushSourceChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: HistoryStatesSnapshotScrubberProps) {
  const override = useComponentOverride('HistoryStatesSnapshotScrubber');
  const states = controlledStates ?? defaultStates;

  const [internalSnapshots, setInternalSnapshots] = useState<ReadonlyArray<HistorySnapshotEntry>>(
    () => defaultSnapshots
  );
  const snapshots = controlledSnapshots ?? internalSnapshots;

  const [internalIndex, setInternalIndex] = useState<number>(() =>
    defaultActiveIndex !== undefined
      ? Math.min(Math.max(0, defaultActiveIndex), Math.max(0, states.length - 1))
      : Math.max(0, states.length - 1)
  );
  const activeIndex = Math.min(
    Math.max(0, controlledIndex ?? internalIndex),
    Math.max(0, states.length - 1)
  );

  const [internalBrushId, setInternalBrushId] = useState<string | null>(defaultBrushSourceId);
  const brushSourceId = controlledBrushId !== undefined ? controlledBrushId : internalBrushId;

  const [snapSeq, setSnapSeq] = useState<number>(() => defaultSnapshots.length + 1);

  const selectIndex = (idx: number) => {
    const clamped = Math.min(Math.max(0, idx), Math.max(0, states.length - 1));
    const entry = states[clamped];
    if (!entry) return;
    if (controlledIndex === undefined) {
      setInternalIndex(clamped);
    }
    onSelectState?.(clamped, entry);
  };

  const handleTakeSnapshot = () => {
    const activeState = states[activeIndex];
    if (!activeState) return;
    const seq = snapSeq;
    setSnapSeq(seq + 1);
    const created: HistorySnapshotEntry = {
      id: `snap-${seq}`,
      label: `Snapshot ${seq} (${activeState.label})`,
      basedOnStateId: activeState.id,
    };
    if (controlledSnapshots === undefined) {
      setInternalSnapshots((prev) => [...prev, created]);
    }
    onTakeSnapshot?.(created);
  };

  const toggleBrushSource = (id: string) => {
    const next = brushSourceId === id ? null : id;
    if (controlledBrushId === undefined) {
      setInternalBrushId(next);
    }
    onBrushSourceChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('HistoryStatesSnapshotScrubber', {
      stateCount: states.length,
      snapshotCount: snapshots.length,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3.5 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  const canUndo = activeIndex > 0;
  const canRedo = activeIndex < states.length - 1;

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <History
            className="w-4 h-4 block shrink-0 prism-contain-box"
            style={STYLE_PRIMARY_MAIN}
            aria-hidden="true"
          />
          <span
            className="text-xs font-semibold uppercase tracking-wider leading-none"
            style={STYLE_TEXT_SECONDARY}
          >
            History States
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Undo step"
            disabled={!canUndo}
            onClick={() => selectIndex(activeIndex - 1)}
            className="prism-chip h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_TEXT_PRIMARY}
          >
            <Undo2 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Redo step"
            disabled={!canRedo}
            onClick={() => selectIndex(activeIndex + 1)}
            className="prism-chip h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_TEXT_PRIMARY}
          >
            <Redo2 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Take snapshot"
            disabled={states.length === 0}
            onClick={handleTakeSnapshot}
            className="prism-chip h-7 px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_BADGE_PRIMARY}
          >
            <Camera className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Take Snapshot</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 pb-2 border-b" style={STYLE_BORDER_DIVIDER}>
        <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
          Snapshots ({snapshots.length})
        </span>
        <div role="list" aria-label="Pinned snapshots" className="flex flex-col gap-1">
          {snapshots.map((snap) => {
            const isBrush = brushSourceId === snap.id;
            return (
              <div
                key={snap.id}
                role="listitem"
                className="prism-chip rounded-xl px-2.5 py-1.5 border flex items-center gap-2 text-xs"
                style={isBrush ? STYLE_BORDER_PRIMARY : STYLE_BORDER_DIVIDER}
              >
                <button
                  type="button"
                  aria-label={`Set History Brush source to ${snap.label}`}
                  aria-pressed={isBrush}
                  onClick={() => toggleBrushSource(snap.id)}
                  className="h-6 w-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer"
                  style={isBrush ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
                >
                  <Brush className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
                </button>
                <span className="font-medium truncate flex-1" style={STYLE_TEXT_PRIMARY}>
                  {snap.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
          Edit Stack ({activeIndex + 1} / {states.length})
        </span>
        <div role="list" aria-label="Chronological history states" className="flex flex-col gap-1">
          {states.map((entry, idx) => {
            const isActive = idx === activeIndex;
            const isUndone = idx > activeIndex;
            const isBrush = brushSourceId === entry.id;
            return (
              <div
                key={entry.id}
                role="listitem"
                className={cx(
                  'prism-chip rounded-xl px-2.5 py-1.5 border flex items-center gap-2 text-xs transition-opacity',
                  isUndone && 'opacity-50'
                )}
                style={isActive ? STYLE_BORDER_PRIMARY : STYLE_BORDER_DIVIDER}
              >
                <button
                  type="button"
                  aria-label={`Set History Brush source to ${entry.label}`}
                  aria-pressed={isBrush}
                  onClick={() => toggleBrushSource(entry.id)}
                  className="h-6 w-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer"
                  style={isBrush ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
                >
                  <Brush className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => selectIndex(idx)}
                  className="flex-1 flex items-center justify-between gap-2 text-left cursor-pointer focus-visible:outline-none min-w-0"
                >
                  <span
                    className="truncate font-medium"
                    style={
                      isActive
                        ? STYLE_PRIMARY_MAIN
                        : isUndone
                          ? STYLE_TEXT_DISABLED
                          : STYLE_TEXT_PRIMARY
                    }
                  >
                    {entry.label}
                  </span>
                  {entry.timestamp && (
                    <span className="font-mono shrink-0" style={STYLE_TEXT_SECONDARY}>
                      {entry.timestamp}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export const HistoryStatesSnapshotScrubber = /*#__PURE__*/ memoWithDisplayName(
  HistoryStatesSnapshotScrubberInner,
  'HistoryStatesSnapshotScrubber'
);
