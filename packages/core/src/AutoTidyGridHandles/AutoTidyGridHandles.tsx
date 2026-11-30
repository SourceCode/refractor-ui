'use client';

import { useCallback, useId, useState } from 'react';
import { Columns3, Grid2x2, RotateCcw, Sparkles } from 'lucide-react';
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

export interface TidyGridItem {
  id: string;
  label: string;
  offsetX?: number;
  offsetY?: number;
}

export interface TidyGridSnapResult {
  columns: number;
  rowGap: number;
  columnGap: number;
  itemCount: number;
}

export interface AutoTidyGridHandlesProps extends BaseProps<HTMLDivElement> {
  /** Selected canvas items to tidy into a uniform grid. */
  items?: ReadonlyArray<TidyGridItem>;
  /** Controlled column count (clamped 1..6). */
  columns?: number;
  /** Initial uncontrolled column count (defaults to `3`). */
  defaultColumns?: number;
  /** Callback when column count changes. */
  onColumnsChange?: (columns: number) => void;
  /** Controlled vertical row gap in pixels (4..48). */
  rowGap?: number;
  /** Initial uncontrolled row gap in pixels (defaults to `16`). */
  defaultRowGap?: number;
  /** Callback when row gap changes. */
  onRowGapChange?: (gap: number) => void;
  /** Controlled horizontal column gap in pixels (4..48). */
  columnGap?: number;
  /** Initial uncontrolled column gap in pixels (defaults to `16`). */
  defaultColumnGap?: number;
  /** Callback when column gap changes. */
  onColumnGapChange?: (gap: number) => void;
  /** Controlled snapped state. */
  snapped?: boolean;
  /** Initial uncontrolled snapped state (defaults to `false`). */
  defaultSnapped?: boolean;
  /** Callback invoked when Auto-Tidy snaps items into the grid. */
  onTidySnap?: (result: TidyGridSnapResult) => void;
  /** Disables all spacing controls and snap actions. */
  disabled?: boolean;
}

const DEFAULT_ITEMS: ReadonlyArray<TidyGridItem> = [
  { id: 'card-1', label: 'Hero Spec', offsetX: -6, offsetY: 5 },
  { id: 'card-2', label: 'Token Matrix', offsetX: 8, offsetY: -4 },
  { id: 'card-3', label: 'Motion Curve', offsetX: -4, offsetY: 7 },
  { id: 'card-4', label: 'Glass Layers', offsetX: 6, offsetY: -5 },
  { id: 'card-5', label: 'A11y Audit', offsetX: -7, offsetY: 4 },
  { id: 'card-6', label: 'Export Preset', offsetX: 5, offsetY: -6 },
];

const COLUMN_CHOICES: ReadonlyArray<number> = [2, 3, 4];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('auto-tidy-grid-handles');
const CONTROLS_CLASS = /*#__PURE__*/ stableClassName('auto-tidy-grid-handles', 'controls');
const STAGE_CLASS = /*#__PURE__*/ stableClassName('auto-tidy-grid-handles', 'stage');

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function AutoTidyGridHandlesInner({
  items = DEFAULT_ITEMS,
  columns,
  defaultColumns = 3,
  onColumnsChange,
  rowGap,
  defaultRowGap = 16,
  onRowGapChange,
  columnGap,
  defaultColumnGap = 16,
  onColumnGapChange,
  snapped,
  defaultSnapped = false,
  onTidySnap,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: AutoTidyGridHandlesProps) {
  const override = useComponentOverride('AutoTidyGridHandles');
  const headingId = useId();
  const rowSliderId = useId();
  const colSliderId = useId();

  const [activeColumns, setActiveColumns] = useControllableState<number>({
    value: columns,
    defaultValue: clamp(defaultColumns, 1, 6),
    onChange: onColumnsChange,
  });

  const [activeRowGap, setActiveRowGap] = useControllableState<number>({
    value: rowGap,
    defaultValue: clamp(defaultRowGap, 4, 48),
    onChange: onRowGapChange,
  });

  const [activeColGap, setActiveColGap] = useControllableState<number>({
    value: columnGap,
    defaultValue: clamp(defaultColumnGap, 4, 48),
    onChange: onColumnGapChange,
  });

  const [isSnapped, setIsSnapped] = useControllableState<boolean>({
    value: snapped,
    defaultValue: defaultSnapped,
  });

  const [statusMessage, setStatusMessage] = useState<string>('');

  const safeColumns = clamp(activeColumns, 1, 6);
  const safeRowGap = clamp(activeRowGap, 4, 48);
  const safeColGap = clamp(activeColGap, 4, 48);

  const handleTidySnap = useCallback(() => {
    if (disabled || items.length === 0) {
      return;
    }
    setIsSnapped(true);
    const result: TidyGridSnapResult = {
      columns: safeColumns,
      rowGap: safeRowGap,
      columnGap: safeColGap,
      itemCount: items.length,
    };
    setStatusMessage(
      `Tidied ${items.length} items into ${safeColumns} columns (${safeRowGap}px × ${safeColGap}px gap)`
    );
    onTidySnap?.(result);
  }, [disabled, items.length, onTidySnap, safeColGap, safeColumns, safeRowGap, setIsSnapped]);

  const handleScatterReset = useCallback(() => {
    if (disabled) {
      return;
    }
    setIsSnapped(false);
    setStatusMessage('Restored freeform item offsets');
  }, [disabled, setIsSnapped]);

  const handleColumnSelect = useCallback(
    (nextCols: number) => {
      if (disabled) {
        return;
      }
      setActiveColumns(nextCols);
      setIsSnapped(true);
      setStatusMessage(`Grid set to ${nextCols} columns`);
    },
    [disabled, setActiveColumns, setIsSnapped]
  );

  const merged = mergeProps({
    themeTarget: themeProps('AutoTidyGridHandles', {
      snapped: isSnapped,
      columns: safeColumns,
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
      <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            <Grid2x2 className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3
              id={headingId}
              className="text-sm font-semibold truncate"
              style={STYLE_TEXT_PRIMARY}
            >
              Auto-Tidy Grid Handles
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {items.length} selected · {isSnapped ? 'Aligned grid' : 'Scattered selection'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={disabled || items.length === 0}
            onClick={handleTidySnap}
            className="prism-btn-primary prism-focus-ring h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>Tidy Up</span>
          </button>
          <button
            type="button"
            disabled={disabled || !isSnapped}
            onClick={handleScatterReset}
            aria-label="Reset tidy layout"
            className="prism-btn-secondary prism-focus-ring h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>Scatter</span>
          </button>
        </div>
      </div>

      <div
        className={cx(
          CONTROLS_CLASS,
          'prism-well rounded-xl p-3 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center'
        )}
      >
        <div className="flex flex-col gap-1.5">
          <span
            className="text-[11px] font-semibold uppercase tracking-wide inline-flex items-center gap-1"
            style={STYLE_TEXT_SECONDARY}
          >
            <Columns3 aria-hidden="true" className="w-3 h-3" />
            Columns
          </span>
          <div role="group" aria-label="Grid column count" className="flex items-center gap-1">
            {COLUMN_CHOICES.map((choice) => {
              const active = safeColumns === choice;
              return (
                <button
                  key={choice}
                  type="button"
                  disabled={disabled}
                  aria-pressed={active}
                  onClick={() => handleColumnSelect(choice)}
                  className={cx(
                    'prism-focus-ring h-7 px-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
                    active ? 'prism-crystal' : 'border-transparent'
                  )}
                  style={{
                    color: active ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
                    borderColor: active ? 'var(--prism-primary-main)' : 'transparent',
                  }}
                >
                  {choice} col
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor={rowSliderId} className="font-medium" style={STYLE_TEXT_SECONDARY}>
              Row Gap
            </label>
            <span className="font-mono tabular-nums font-semibold" style={STYLE_TEXT_PRIMARY}>
              {safeRowGap}px
            </span>
          </div>
          <input
            id={rowSliderId}
            type="range"
            min={4}
            max={48}
            step={2}
            disabled={disabled}
            value={safeRowGap}
            onChange={(e) => {
              const next = clamp(Number(e.target.value), 4, 48);
              setActiveRowGap(next);
              setIsSnapped(true);
            }}
            className="w-full accent-[var(--prism-primary-main)] cursor-pointer disabled:cursor-not-allowed"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor={colSliderId} className="font-medium" style={STYLE_TEXT_SECONDARY}>
              Column Gap
            </label>
            <span className="font-mono tabular-nums font-semibold" style={STYLE_TEXT_PRIMARY}>
              {safeColGap}px
            </span>
          </div>
          <input
            id={colSliderId}
            type="range"
            min={4}
            max={48}
            step={2}
            disabled={disabled}
            value={safeColGap}
            onChange={(e) => {
              const next = clamp(Number(e.target.value), 4, 48);
              setActiveColGap(next);
              setIsSnapped(true);
            }}
            className="w-full accent-[var(--prism-primary-main)] cursor-pointer disabled:cursor-not-allowed"
          />
        </div>
      </div>

      <div
        data-testid="tidy-grid-stage"
        className={cx(STAGE_CLASS, 'prism-well rounded-xl p-4 border min-h-[152px]')}
        style={STYLE_BORDER_DIVIDER}
      >
        {items.length === 0 ? (
          <p className="text-xs text-center py-8" style={STYLE_TEXT_SECONDARY}>
            Select two or more objects to tidy into an aligned grid.
          </p>
        ) : (
          <div
            className="grid transition-[gap] duration-200"
            style={{
              gridTemplateColumns: `repeat(${safeColumns}, minmax(0, 1fr))`,
              rowGap: `${safeRowGap}px`,
              columnGap: `${safeColGap}px`,
            }}
          >
            {items.map((item) => {
              const tx = isSnapped ? 0 : (item.offsetX ?? 0);
              const ty = isSnapped ? 0 : (item.offsetY ?? 0);
              return (
                <div
                  key={item.id}
                  data-testid={`tidy-item-${item.id}`}
                  data-snapped={isSnapped ? 'true' : 'false'}
                  className="prism-crystal rounded-lg px-3 py-2.5 border text-xs font-medium truncate transition-transform duration-200"
                  style={{
                    borderColor: isSnapped ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
                    color: 'var(--prism-text-primary)',
                    transform: `translate(${tx}px, ${ty}px)`,
                  }}
                >
                  {item.label}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="text-xs flex items-center justify-between gap-2"
        style={STYLE_TEXT_SECONDARY}
      >
        <span>
          {statusMessage ||
            `Spacing: ${safeRowGap}px row · ${safeColGap}px col · ${safeColumns} columns`}
        </span>
      </div>
    </div>
  );
}

export const AutoTidyGridHandles = /*#__PURE__*/ memoWithDisplayName(
  AutoTidyGridHandlesInner,
  'AutoTidyGridHandles'
);
