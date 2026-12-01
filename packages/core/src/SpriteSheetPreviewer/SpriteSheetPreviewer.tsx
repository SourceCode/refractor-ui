'use client';

import { useEffect, useState } from 'react';
import { Download, Grid, Pause, Play } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface SpriteTagRange {
  name: string;
  startFrame: number;
  endFrame: number;
}

export type SpritePackingMode = 'strip' | 'grid' | 'pot-atlas';

export interface SpriteSheetConfig {
  activeTag: string;
  fps: number;
  playing: boolean;
  columns: number;
  rows: number;
  packing: SpritePackingMode;
}

type SpriteSheetPreviewerBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface SpriteSheetPreviewerProps extends SpriteSheetPreviewerBaseProps {
  /** Tagged animation frame ranges (e.g. Idle, Walk, Attack). */
  tags?: ReadonlyArray<SpriteTagRange>;
  /** Initial active tag name. */
  defaultTag?: string;
  /** Initial playback FPS (1-60). */
  defaultFps?: number;
  /** Initial sprite grid columns (1-16). */
  defaultColumns?: number;
  /** Initial sprite grid rows (1-16). */
  defaultRows?: number;
  /** Initial export packing mode. */
  defaultPacking?: SpritePackingMode;
  /** Initial playback state. */
  defaultPlaying?: boolean;
  /** Fired whenever tag, FPS, playing, slicing, or packing settings change. */
  onConfigChange?: (config: SpriteSheetConfig) => void;
  /** Optional export callback triggered when Export Sheet is clicked. */
  onExport?: (config: SpriteSheetConfig) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('sprite-sheet-previewer');

const DEFAULT_TAGS: ReadonlyArray<SpriteTagRange> = [
  { name: 'Idle', startFrame: 1, endFrame: 4 },
  { name: 'Walk', startFrame: 5, endFrame: 10 },
  { name: 'Attack', startFrame: 11, endFrame: 16 },
];

const PACKING_MODES: ReadonlyArray<{ value: SpritePackingMode; label: string }> = [
  { value: 'strip', label: 'Strip' },
  { value: 'grid', label: 'Grid' },
  { value: 'pot-atlas', label: 'POT Atlas' },
];

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function SpriteSheetPreviewerInner({
  tags = DEFAULT_TAGS,
  defaultTag,
  defaultFps = 12,
  defaultColumns = 4,
  defaultRows = 4,
  defaultPacking = 'grid',
  defaultPlaying = false,
  onConfigChange,
  onExport,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SpriteSheetPreviewerProps) {
  const override = useComponentOverride('SpriteSheetPreviewer');
  const firstTag = tags[0] ?? { name: 'Idle', startFrame: 1, endFrame: 4 };

  const [activeTag, setActiveTag] = useState<string>(() => defaultTag ?? firstTag.name);
  const [fps, setFps] = useState<number>(() => clamp(defaultFps, 1, 60));
  const [playing, setPlaying] = useState<boolean>(defaultPlaying);
  const [columns, setColumns] = useState<number>(() => clamp(defaultColumns, 1, 16));
  const [rows, setRows] = useState<number>(() => clamp(defaultRows, 1, 16));
  const [packing, setPacking] = useState<SpritePackingMode>(defaultPacking);

  const resolvedTag = tags.find((t) => t.name === activeTag) ?? firstTag;
  const [currentFrame, setCurrentFrame] = useState<number>(resolvedTag.startFrame);

  useEffect(() => {
    if (!playing) return;
    const intervalMs = Math.max(16, Math.round(1000 / fps));
    const timer = window.setInterval(() => {
      setCurrentFrame((prev) =>
        prev >= resolvedTag.endFrame || prev < resolvedTag.startFrame
          ? resolvedTag.startFrame
          : prev + 1
      );
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, fps, resolvedTag.startFrame, resolvedTag.endFrame]);

  const emitConfig = (patch: Partial<SpriteSheetConfig>) => {
    onConfigChange?.({
      activeTag: patch.activeTag ?? resolvedTag.name,
      fps: patch.fps ?? fps,
      playing: patch.playing ?? playing,
      columns: patch.columns ?? columns,
      rows: patch.rows ?? rows,
      packing: patch.packing ?? packing,
    });
  };

  const handleSelectTag = (tag: SpriteTagRange) => {
    setActiveTag(tag.name);
    setCurrentFrame(tag.startFrame);
    emitConfig({ activeTag: tag.name });
  };

  const handleTogglePlay = () => {
    const next = !playing;
    setPlaying(next);
    emitConfig({ playing: next });
  };

  const handleFpsChange = (nextFps: number) => {
    const clamped = clamp(Math.round(nextFps), 1, 60);
    setFps(clamped);
    emitConfig({ fps: clamped });
  };

  const handleColumnsChange = (nextCols: number) => {
    const clamped = clamp(Math.round(nextCols), 1, 16);
    setColumns(clamped);
    emitConfig({ columns: clamped });
  };

  const handleRowsChange = (nextRows: number) => {
    const clamped = clamp(Math.round(nextRows), 1, 16);
    setRows(clamped);
    emitConfig({ rows: clamped });
  };

  const handlePackingChange = (nextPacking: SpritePackingMode) => {
    setPacking(nextPacking);
    emitConfig({ packing: nextPacking });
  };

  const frameIndexZero = Math.max(0, currentFrame - 1);
  const cellCol = frameIndexZero % columns;
  const cellRow = Math.floor(frameIndexZero / columns) % rows;
  const spriteOffsetX = 48 + ((currentFrame - resolvedTag.startFrame) * 14) % 64;
  const spriteBounceY = 58 - ((currentFrame % 2) * 8);

  const merged = mergeProps({
    themeTarget: themeProps('SpriteSheetPreviewer', {
      activeTag: resolvedTag.name,
      packing,
      playing,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3.5 flex flex-col gap-3'),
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
          <Grid
            className="w-4 h-4 block shrink-0 prism-contain-box"
            style={STYLE_PRIMARY_MAIN}
            aria-hidden="true"
          />
          <span
            className="text-xs font-semibold uppercase tracking-wider leading-none"
            style={STYLE_TEXT_SECONDARY}
          >
            Sprite Sheet Previewer
          </span>
        </div>

        <div role="group" aria-label="Sprite animation tags" className="flex items-center gap-1">
          {tags.map((tag) => {
            const selected = tag.name === resolvedTag.name;
            return (
              <button
                key={tag.name}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectTag(tag)}
                className="prism-chip h-7 px-2.5 rounded-lg text-xs font-medium cursor-pointer"
                style={selected ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
              >
                {tag.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border p-2.5 flex flex-col gap-2" style={STYLE_BORDER_DIVIDER}>
        <svg
          viewBox="0 0 160 96"
          className="w-full h-24 block prism-contain-box"
          role="img"
          aria-label={`Sprite viewport playing ${resolvedTag.name} frame ${currentFrame}`}
        >
          <rect
            x="4"
            y="4"
            width="152"
            height="88"
            rx="6"
            fill="none"
            stroke="var(--prism-divider)"
            strokeWidth="1"
          />
          <line
            x1="12"
            y1="76"
            x2="148"
            y2="76"
            stroke="var(--prism-divider)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <rect
            x={spriteOffsetX - 10}
            y={spriteBounceY - 14}
            width="20"
            height="24"
            rx="5"
            fill="var(--prism-primary-main)"
            fillOpacity="0.3"
            stroke="var(--prism-primary-main)"
            strokeWidth="2"
          />
          <circle
            cx={spriteOffsetX}
            cy={spriteBounceY - 20}
            r="6"
            fill="var(--prism-info-main)"
            fillOpacity="0.8"
          />
        </svg>

        <div className="flex items-center justify-between text-xs font-mono px-1">
          <span style={STYLE_TEXT_PRIMARY}>
            {resolvedTag.name}: #{currentFrame} ({resolvedTag.startFrame}–{resolvedTag.endFrame})
          </span>
          <span style={STYLE_TEXT_SECONDARY}>
            Cell ({cellCol + 1}, {cellRow + 1}) · {columns}×{rows}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          aria-label={playing ? 'Pause sprite preview' : 'Play sprite preview'}
          aria-pressed={playing}
          onClick={handleTogglePlay}
          className="prism-chip h-7 px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-medium cursor-pointer"
          style={playing ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
        >
          {playing ? (
            <Pause className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          )}
          <span>{playing ? 'Pause' : 'Play'}</span>
        </button>

        <label className="flex items-center gap-2 flex-1 min-w-36 text-xs">
          <span className="shrink-0 font-medium" style={STYLE_TEXT_SECONDARY}>
            FPS
          </span>
          <input
            type="range"
            aria-label="Target FPS"
            min={1}
            max={60}
            value={fps}
            onChange={(e) => handleFpsChange(Number(e.target.value))}
            className="flex-1 min-w-0 cursor-pointer"
          />
          <span className="w-10 text-right font-mono shrink-0" style={STYLE_TEXT_PRIMARY}>
            {fps} fps
          </span>
        </label>
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t"
        style={STYLE_BORDER_DIVIDER}
      >
        <div className="flex items-center gap-2 text-xs">
          <label className="flex items-center gap-1">
            <span style={STYLE_TEXT_SECONDARY}>Cols</span>
            <input
              type="number"
              aria-label="Grid columns"
              min={1}
              max={16}
              value={columns}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (!Number.isNaN(val)) handleColumnsChange(val);
              }}
              className="prism-chip w-12 h-7 px-1.5 rounded-lg border font-mono text-xs text-right focus-visible:outline-none"
              style={STYLE_BORDER_DIVIDER}
            />
          </label>
          <span aria-hidden="true" style={STYLE_TEXT_SECONDARY}>
            by
          </span>
          <label className="flex items-center gap-1">
            <span style={STYLE_TEXT_SECONDARY}>Rows</span>
            <input
              type="number"
              aria-label="Grid rows"
              min={1}
              max={16}
              value={rows}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (!Number.isNaN(val)) handleRowsChange(val);
              }}
              className="prism-chip w-12 h-7 px-1.5 rounded-lg border font-mono text-xs text-right focus-visible:outline-none"
              style={STYLE_BORDER_DIVIDER}
            />
          </label>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Export packing mode"
            className="prism-chip h-7 p-0.5 rounded-lg border inline-flex items-center gap-0.5"
            style={STYLE_BORDER_DIVIDER}
          >
            {PACKING_MODES.map((mode) => {
              const active = packing === mode.value;
              return (
                <button
                  key={mode.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handlePackingChange(mode.value)}
                  className="h-6 px-2 rounded-md text-xs font-medium cursor-pointer"
                  style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          {onExport && (
            <button
              type="button"
              onClick={() =>
                onExport({
                  activeTag: resolvedTag.name,
                  fps,
                  playing,
                  columns,
                  rows,
                  packing,
                })
              }
              className="h-7 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              style={STYLE_BADGE_PRIMARY}
            >
              <Download
                className="w-3.5 h-3.5 block shrink-0 prism-contain-box"
                aria-hidden="true"
              />
              <span>Export</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export const SpriteSheetPreviewer = /*#__PURE__*/ memoWithDisplayName(
  SpriteSheetPreviewerInner,
  'SpriteSheetPreviewer'
);
