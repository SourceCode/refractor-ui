'use client';

import { useCallback, useState } from 'react';
import {
  ChevronDown,
  Copy,
  Film,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Trash2,
} from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BORDER_DIVIDER,
  STYLE_BORDER_PRIMARY,
  STYLE_ERROR_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type FrameDelayOption = '0' | '0.05s' | '0.1s' | '0.2s' | '0.5s';

export type FrameThumbnailTone = 'primary' | 'secondary' | 'info' | 'success' | 'warning';

export interface AnimationFrameItem {
  id: string;
  label: string;
  delay: FrameDelayOption;
  thumbnailTone?: FrameThumbnailTone;
}

type FrameAnimationStripBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface FrameAnimationStripProps extends FrameAnimationStripBaseProps {
  /** Controlled list of animation frames. */
  frames?: ReadonlyArray<AnimationFrameItem>;
  /** Initial frames for uncontrolled mode. */
  defaultFrames?: ReadonlyArray<AnimationFrameItem>;
  /** Controlled active frame ID. */
  activeFrameId?: string;
  /** Initial active frame ID for uncontrolled mode. */
  defaultActiveFrameId?: string;
  /** Controlled playback state. */
  playing?: boolean;
  /** Initial playback state for uncontrolled mode. */
  defaultPlaying?: boolean;
  /** Fired when a frame is selected or stepped to. */
  onSelectFrame?: (frameId: string) => void;
  /** Fired when frames are added, duplicated, deleted, or their delay changes. */
  onFramesChange?: (frames: ReadonlyArray<AnimationFrameItem>) => void;
  /** Fired when play/pause is toggled. */
  onPlayToggle?: (playing: boolean) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('frame-animation-strip');

export const FRAME_DELAY_OPTIONS: ReadonlyArray<FrameDelayOption> = [
  '0',
  '0.05s',
  '0.1s',
  '0.2s',
  '0.5s',
];

const TONE_CYCLE: ReadonlyArray<FrameThumbnailTone> = [
  'primary',
  'info',
  'secondary',
  'success',
  'warning',
];

const DEFAULT_FRAMES: ReadonlyArray<AnimationFrameItem> = [
  { id: 'frame-1', label: 'Key A', delay: '0.1s', thumbnailTone: 'primary' },
  { id: 'frame-2', label: 'Mid 1', delay: '0.1s', thumbnailTone: 'info' },
  { id: 'frame-3', label: 'Mid 2', delay: '0.05s', thumbnailTone: 'secondary' },
  { id: 'frame-4', label: 'Key B', delay: '0.2s', thumbnailTone: 'success' },
];

function toneToCssVar(tone: FrameThumbnailTone | undefined): string {
  switch (tone) {
    case 'secondary':
      return 'var(--prism-secondary-main)';
    case 'info':
      return 'var(--prism-info-main)';
    case 'success':
      return 'var(--prism-success-main)';
    case 'warning':
      return 'var(--prism-warning-main)';
    case 'primary':
    default:
      return 'var(--prism-primary-main)';
  }
}

function FrameAnimationStripInner({
  frames: controlledFrames,
  defaultFrames = DEFAULT_FRAMES,
  activeFrameId: controlledActiveId,
  defaultActiveFrameId,
  playing: controlledPlaying,
  defaultPlaying = false,
  onSelectFrame,
  onFramesChange,
  onPlayToggle,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: FrameAnimationStripProps) {
  const override = useComponentOverride('FrameAnimationStrip');
  const [internalFrames, setInternalFrames] = useState<ReadonlyArray<AnimationFrameItem>>(
    () => defaultFrames
  );
  const frames = controlledFrames ?? internalFrames;

  const [internalActiveId, setInternalActiveId] = useState<string>(
    () => defaultActiveFrameId ?? frames[0]?.id ?? ''
  );
  const rawActiveId = controlledActiveId ?? internalActiveId;
  const activeIndex = Math.max(
    0,
    frames.findIndex((f) => f.id === rawActiveId)
  );
  const activeFrame = frames[activeIndex];
  const resolvedActiveId = activeFrame?.id ?? '';

  const [internalPlaying, setInternalPlaying] = useState<boolean>(defaultPlaying);
  const isPlaying = controlledPlaying ?? internalPlaying;

  const [nextSeq, setNextSeq] = useState<number>(() => defaultFrames.length + 1);

  const commitFrames = useCallback(
    (next: ReadonlyArray<AnimationFrameItem>) => {
      if (controlledFrames === undefined) {
        setInternalFrames(next);
      }
      onFramesChange?.(next);
    },
    [controlledFrames, onFramesChange]
  );

  const selectFrame = useCallback(
    (id: string) => {
      if (controlledActiveId === undefined) {
        setInternalActiveId(id);
      }
      onSelectFrame?.(id);
    },
    [controlledActiveId, onSelectFrame]
  );

  const handleTogglePlay = () => {
    const next = !isPlaying;
    if (controlledPlaying === undefined) {
      setInternalPlaying(next);
    }
    onPlayToggle?.(next);
  };

  const handleStep = (delta: -1 | 1) => {
    if (frames.length === 0) return;
    const nextIdx = (activeIndex + delta + frames.length) % frames.length;
    const target = frames[nextIdx];
    if (target) {
      selectFrame(target.id);
    }
  };

  const handleAddFrame = () => {
    const seq = nextSeq;
    setNextSeq(seq + 1);
    const tone = TONE_CYCLE[(seq - 1) % TONE_CYCLE.length] ?? 'primary';
    const created: AnimationFrameItem = {
      id: `frame-${seq}`,
      label: `Frame ${seq}`,
      delay: '0.1s',
      thumbnailTone: tone,
    };
    const next = [...frames, created];
    commitFrames(next);
    selectFrame(created.id);
  };

  const handleDuplicateFrame = () => {
    if (!activeFrame) return;
    const seq = nextSeq;
    setNextSeq(seq + 1);
    const copy: AnimationFrameItem = {
      ...activeFrame,
      id: `frame-${seq}`,
      label: `${activeFrame.label} Copy`,
    };
    const next = [
      ...frames.slice(0, activeIndex + 1),
      copy,
      ...frames.slice(activeIndex + 1),
    ];
    commitFrames(next);
    selectFrame(copy.id);
  };

  const handleDeleteFrame = (idToDelete: string) => {
    if (frames.length <= 1) return;
    const idx = frames.findIndex((f) => f.id === idToDelete);
    if (idx === -1) return;
    const next = frames.filter((f) => f.id !== idToDelete);
    commitFrames(next);
    if (idToDelete === resolvedActiveId) {
      const fallback = next[Math.min(idx, next.length - 1)];
      if (fallback) {
        selectFrame(fallback.id);
      }
    }
  };

  const handleDelayChange = (id: string, delay: FrameDelayOption) => {
    const next = frames.map((f) => (f.id === id ? { ...f, delay } : f));
    commitFrames(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('FrameAnimationStrip', {
      frameCount: frames.length,
      playing: isPlaying,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Film
            className="w-4 h-4 block shrink-0 prism-contain-box"
            style={STYLE_PRIMARY_MAIN}
            aria-hidden="true"
          />
          <span
            className="text-xs font-semibold uppercase tracking-wider leading-none"
            style={STYLE_TEXT_SECONDARY}
          >
            Frame Strip
          </span>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded-full"
            style={STYLE_BADGE_PRIMARY}
          >
            {frames.length > 0 ? `${activeIndex + 1} / ${frames.length}` : '0 / 0'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-label="Step previous frame"
            disabled={frames.length <= 1}
            onClick={() => handleStep(-1)}
            className="prism-chip h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_TEXT_PRIMARY}
          >
            <SkipBack className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            aria-pressed={isPlaying}
            disabled={frames.length === 0}
            onClick={handleTogglePlay}
            className="prism-chip h-7 px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={isPlaying ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            )}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            aria-label="Step next frame"
            disabled={frames.length <= 1}
            onClick={() => handleStep(1)}
            className="prism-chip h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_TEXT_PRIMARY}
          >
            <SkipForward
              className="w-3.5 h-3.5 block shrink-0 prism-contain-box"
              aria-hidden="true"
            />
          </button>

          <span
            className="w-px h-4 mx-0.5"
            style={{ backgroundColor: 'var(--prism-divider)' }}
            aria-hidden="true"
          />

          <button
            type="button"
            aria-label="Add frame"
            onClick={handleAddFrame}
            className="prism-chip h-7 px-2 rounded-lg inline-flex items-center gap-1 text-xs font-medium cursor-pointer"
            style={STYLE_TEXT_PRIMARY}
          >
            <Plus className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Add</span>
          </button>

          <button
            type="button"
            aria-label="Duplicate active frame"
            disabled={!activeFrame}
            onClick={handleDuplicateFrame}
            className="prism-chip h-7 px-2 rounded-lg inline-flex items-center gap-1 text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_TEXT_PRIMARY}
          >
            <Copy className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Duplicate</span>
          </button>

          <button
            type="button"
            aria-label="Delete active frame"
            disabled={frames.length <= 1 || !activeFrame}
            onClick={() => {
              if (activeFrame) {
                handleDeleteFrame(activeFrame.id);
              }
            }}
            className="prism-chip h-7 px-2 rounded-lg inline-flex items-center gap-1 text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_ERROR_MAIN}
          >
            <Trash2 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      <div
        role="list"
        aria-label="Animation frames"
        className="flex items-stretch gap-2 overflow-x-auto pb-1"
      >
        {frames.map((frame, idx) => {
          const isSelected = frame.id === resolvedActiveId;
          const accent = toneToCssVar(frame.thumbnailTone);
          const offsetX = 14 + ((idx * 9) % 32);

          return (
            <div
              key={frame.id}
              role="listitem"
              className="prism-chip rounded-xl p-2 flex flex-col gap-1.5 w-28 shrink-0 border transition-colors"
              style={isSelected ? STYLE_BORDER_PRIMARY : STYLE_BORDER_DIVIDER}
            >
              <button
                type="button"
                aria-label={`Select frame ${idx + 1}: ${frame.label}`}
                aria-pressed={isSelected}
                onClick={() => selectFrame(frame.id)}
                className="flex flex-col gap-1.5 text-left cursor-pointer focus-visible:outline-none"
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="text-xs font-mono font-semibold"
                    style={isSelected ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
                  >
                    #{idx + 1}
                  </span>
                  <span
                    className="text-xs truncate"
                    style={STYLE_TEXT_PRIMARY}
                  >
                    {frame.label}
                  </span>
                </div>

                <div
                  className="rounded-lg border overflow-hidden p-1"
                  style={STYLE_BORDER_DIVIDER}
                >
                  <svg
                    viewBox="0 0 64 36"
                    className="w-full h-9 block prism-contain-box"
                    aria-hidden="true"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="60"
                      height="32"
                      rx="4"
                      fill="none"
                      stroke="var(--prism-divider)"
                      strokeWidth="1"
                    />
                    <circle cx={offsetX} cy="18" r="8" fill={accent} opacity="0.85" />
                    <rect
                      x={Math.max(6, offsetX - 10)}
                      y="28"
                      width="20"
                      height="2"
                      rx="1"
                      fill="var(--prism-text-secondary)"
                      opacity="0.4"
                    />
                  </svg>
                </div>
              </button>

              <label
                className="flex items-center justify-between gap-1 text-xs border-t pt-1.5"
                style={STYLE_BORDER_DIVIDER}
              >
                <span className="text-xs shrink-0" style={STYLE_TEXT_SECONDARY}>
                  Delay
                </span>
                <span className="relative inline-flex items-center">
                  <select
                    aria-label={`Delay for frame ${idx + 1}`}
                    value={frame.delay}
                    onChange={(e) =>
                      handleDelayChange(frame.id, e.target.value as FrameDelayOption)
                    }
                    className="appearance-none bg-transparent font-mono text-xs pr-4 focus-visible:outline-none cursor-pointer"
                    style={STYLE_TEXT_PRIMARY}
                  >
                    {FRAME_DELAY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-3 h-3 pointer-events-none shrink-0 absolute right-0 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
                    style={STYLE_TEXT_SECONDARY}
                    aria-hidden="true"
                  />
                </span>
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const FrameAnimationStrip = /*#__PURE__*/ memoWithDisplayName(
  FrameAnimationStripInner,
  'FrameAnimationStrip'
);
