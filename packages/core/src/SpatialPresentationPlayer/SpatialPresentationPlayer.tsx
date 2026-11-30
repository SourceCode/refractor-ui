'use client';

import { useCallback, useId, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, FileText, Presentation } from 'lucide-react';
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

export interface PresentationFrame {
  id: string;
  title: string;
  cameraLabel: string;
  speakerNotes: string;
}

export interface SpatialPresentationPlayerProps extends BaseProps<HTMLDivElement> {
  /** Ordered presentation frames (1..N). */
  frames?: ReadonlyArray<PresentationFrame>;
  /** Controlled active zero-based frame index. */
  activeIndex?: number;
  /** Initial uncontrolled zero-based frame index (defaults to `0`). */
  defaultActiveIndex?: number;
  /** Callback invoked when stepping to another frame. */
  onFrameChange?: (index: number, frame: PresentationFrame) => void;
  /** Initial speaker notes drawer open state (defaults to `false`). */
  defaultNotesOpen?: boolean;
  /** Disables playback navigation and notes toggle. */
  disabled?: boolean;
}

const DEFAULT_FRAMES: ReadonlyArray<PresentationFrame> = [
  {
    id: 'f1',
    title: 'Optical Glass Foundations',
    cameraLabel: 'Zoom 100% · Origin (0, 0)',
    speakerNotes: 'Introduce refraction layers, blur depth tokens, and contrast compliance.',
  },
  {
    id: 'f2',
    title: 'Spatial Canvas Workflows',
    cameraLabel: 'Zoom 125% · Zone B (420, 180)',
    speakerNotes: 'Walk through auto-tidy handles, alignment hairlines, and two-tier locks.',
  },
  {
    id: 'f3',
    title: 'Multiplayer Facilitation',
    cameraLabel: 'Zoom 90% · Zone C (960, 240)',
    speakerNotes: 'Demo blind brainstorm reveal, dot voting, and shared workshop timer.',
  },
  {
    id: 'f4',
    title: 'Release Checklist & Q&A',
    cameraLabel: 'Zoom 110% · Zone D (1440, 80)',
    speakerNotes: 'Summarize test coverage metrics and open the floor for participant questions.',
  },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('spatial-presentation-player');

function SpatialPresentationPlayerInner({
  frames = DEFAULT_FRAMES,
  activeIndex,
  defaultActiveIndex = 0,
  onFrameChange,
  defaultNotesOpen = false,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: SpatialPresentationPlayerProps) {
  const override = useComponentOverride('SpatialPresentationPlayer');
  const headingId = useId();

  const [currentIndex, setCurrentIndex] = useControllableState<number>({
    value: activeIndex,
    defaultValue: Math.max(0, Math.min(Math.max(0, frames.length - 1), defaultActiveIndex)),
  });

  const [notesOpen, setNotesOpen] = useState<boolean>(defaultNotesOpen);

  const safeIndex = frames.length > 0 ? Math.max(0, Math.min(frames.length - 1, currentIndex)) : 0;
  const activeFrame = frames[safeIndex] ?? null;

  const goToIndex = useCallback(
    (next: number) => {
      if (disabled || frames.length === 0) {
        return;
      }
      const clamped = Math.max(0, Math.min(frames.length - 1, next));
      if (clamped === safeIndex) {
        return;
      }
      setCurrentIndex(clamped);
      const target = frames[clamped];
      if (target) {
        onFrameChange?.(clamped, target);
      }
    },
    [disabled, frames, onFrameChange, safeIndex, setCurrentIndex]
  );

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (disabled || event.nativeEvent.isComposing) {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToIndex(safeIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToIndex(safeIndex - 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        goToIndex(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToIndex(frames.length - 1);
      }
    },
    [disabled, frames.length, goToIndex, safeIndex]
  );

  const merged = mergeProps({
    themeTarget: themeProps('SpatialPresentationPlayer', {
      frame: safeIndex + 1,
      notesOpen,
      disabled,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab flex flex-col gap-3 p-4 w-full max-w-full min-w-0`,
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
      tabIndex={disabled ? -1 : 0}
      onKeyDown={handleKeyDown}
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
            <Presentation className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              {activeFrame ? activeFrame.title : 'No Presentation Frames'}
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {activeFrame
                ? `Frame ${safeIndex + 1} of ${frames.length} · ${activeFrame.cameraLabel}`
                : 'Add frames to start spatial playback'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={disabled || safeIndex <= 0}
            aria-label="Previous frame"
            onClick={() => goToIndex(safeIndex - 1)}
            className="prism-btn-secondary prism-focus-ring h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <ChevronLeft aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <span
            data-testid="frame-counter"
            className="prism-crystal px-2.5 py-1 rounded-full text-xs font-mono font-semibold tabular-nums border"
            style={STYLE_BORDER_DIVIDER}
          >
            {frames.length > 0 ? `${safeIndex + 1} / ${frames.length}` : '0 / 0'}
          </span>

          <button
            type="button"
            disabled={disabled || safeIndex >= frames.length - 1}
            aria-label="Next frame"
            onClick={() => goToIndex(safeIndex + 1)}
            className="prism-btn-primary prism-focus-ring h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <span>Next</span>
            <ChevronRight aria-hidden="true" className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            disabled={disabled || !activeFrame}
            aria-expanded={notesOpen}
            data-testid="speaker-notes-toggle"
            onClick={() => setNotesOpen((prev) => !prev)}
            className={cx(
              'prism-focus-ring h-8 px-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed',
              notesOpen ? 'prism-crystal' : 'border-transparent'
            )}
            style={{
              color: notesOpen ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
              borderColor: notesOpen ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
            }}
          >
            <FileText aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Notes</span>
          </button>
        </div>
      </div>

      {frames.length > 0 && (
        <div className="flex items-center gap-1.5" role="group" aria-label="Jump to frame">
          {frames.map((frame, index) => {
            const active = index === safeIndex;
            return (
              <button
                key={frame.id}
                type="button"
                disabled={disabled}
                aria-current={active ? 'step' : undefined}
                aria-label={`Go to frame ${index + 1}: ${frame.title}`}
                onClick={() => goToIndex(index)}
                className="prism-focus-ring h-2 flex-1 rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed"
                style={{
                  backgroundColor: active
                    ? 'var(--prism-primary-main)'
                    : 'var(--prism-divider)',
                }}
              />
            );
          })}
        </div>
      )}

      {notesOpen && activeFrame && (
        <div
          data-testid="speaker-notes-drawer"
          className="prism-well rounded-xl p-3 border text-xs flex flex-col gap-1"
          style={STYLE_BORDER_DIVIDER}
        >
          <span className="text-[11px] font-semibold uppercase tracking-wide" style={STYLE_PRIMARY_MAIN}>
            Speaker Notes — Frame {safeIndex + 1}
          </span>
          <p style={STYLE_TEXT_PRIMARY}>{activeFrame.speakerNotes}</p>
        </div>
      )}

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {activeFrame
          ? `Showing frame ${safeIndex + 1} of ${frames.length}: ${activeFrame.title}`
          : 'No frames available'}
      </div>
    </div>
  );
}

export const SpatialPresentationPlayer = /*#__PURE__*/ memoWithDisplayName(
  SpatialPresentationPlayerInner,
  'SpatialPresentationPlayer'
);
