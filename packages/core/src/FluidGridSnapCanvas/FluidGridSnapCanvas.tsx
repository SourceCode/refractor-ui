'use client';

import { useState, type ReactNode } from 'react';
import { Grid3x3, Magnet } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import { STYLE_BORDER_DIVIDER, STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type FluidGridColumns = 12 | 16 | 24;

export interface FluidGridBlock {
  id: string;
  label: string;
  colStart: number;
  colSpan: number;
  rowStart: number;
  rowSpan: number;
}

export interface FluidGridSnapCanvasProps extends BaseProps<HTMLDivElement> {
  /** Number of fluid columns (`12`, `16`, or `24`). */
  columns?: FluidGridColumns;
  /** Initial column count when uncontrolled. */
  defaultColumns?: FluidGridColumns;
  /** Fired when column count changes. */
  onColumnsChange?: (columns: FluidGridColumns) => void;
  /** Whether the multi-column guide overlay is visible. */
  showGrid?: boolean;
  /** Initial grid visibility when uncontrolled. */
  defaultShowGrid?: boolean;
  /** Fired when grid visibility toggles. */
  onShowGridChange?: (visible: boolean) => void;
  /** Whether block snapping is enabled. */
  snapEnabled?: boolean;
  /** Fired when snap toggle changes. */
  onSnapChange?: (enabled: boolean) => void;
  /** Editable content blocks positioned on the grid. */
  blocks?: ReadonlyArray<FluidGridBlock>;
  /** Currently selected block ID. */
  selectedBlockId?: string;
  /** Fired when a block is selected. */
  onSelectBlock?: (blockId: string) => void;
  /** Optional custom live content rendered inside the canvas. */
  children?: ReactNode;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('fluid-grid-snap-canvas');
const COLUMN_OPTIONS: ReadonlyArray<FluidGridColumns> = /*#__PURE__*/ Object.freeze([12, 16, 24]);
const DEFAULT_BLOCKS: ReadonlyArray<FluidGridBlock> = /*#__PURE__*/ Object.freeze([
  { id: 'hero-title', label: 'Hero Headline', colStart: 1, colSpan: 7, rowStart: 1, rowSpan: 2 },
  { id: 'hero-media', label: 'Showcase Media', colStart: 8, colSpan: 5, rowStart: 1, rowSpan: 2 },
  { id: 'cta-bar', label: 'Primary CTA', colStart: 1, colSpan: 4, rowStart: 3, rowSpan: 1 },
]);

function FluidGridSnapCanvasInner({
  columns: controlledColumns,
  defaultColumns = 12,
  onColumnsChange,
  showGrid: controlledShowGrid,
  defaultShowGrid = true,
  onShowGridChange,
  snapEnabled: controlledSnap,
  onSnapChange,
  blocks = DEFAULT_BLOCKS,
  selectedBlockId,
  onSelectBlock,
  children,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: FluidGridSnapCanvasProps) {
  const override = useComponentOverride('FluidGridSnapCanvas');
  const [internalColumns, setInternalColumns] = useState<FluidGridColumns>(defaultColumns);
  const [internalShowGrid, setInternalShowGrid] = useState<boolean>(defaultShowGrid);
  const [internalSnap, setInternalSnap] = useState<boolean>(true);
  const [internalSelected, setInternalSelected] = useState<string>(blocks[0]?.id ?? '');

  const activeColumns = controlledColumns ?? internalColumns;
  const activeShowGrid = controlledShowGrid ?? internalShowGrid;
  const activeSnap = controlledSnap ?? internalSnap;
  const activeSelected = selectedBlockId ?? internalSelected;

  const handleColumns = (next: FluidGridColumns) => {
    if (controlledColumns === undefined) setInternalColumns(next);
    onColumnsChange?.(next);
  };

  const handleToggleGrid = () => {
    const next = !activeShowGrid;
    if (controlledShowGrid === undefined) setInternalShowGrid(next);
    onShowGridChange?.(next);
  };

  const handleToggleSnap = () => {
    const next = !activeSnap;
    if (controlledSnap === undefined) setInternalSnap(next);
    onSnapChange?.(next);
  };

  const handleSelect = (id: string) => {
    if (selectedBlockId === undefined) setInternalSelected(id);
    onSelectBlock?.(id);
  };

  const merged = mergeProps({
    themeTarget: themeProps('FluidGridSnapCanvas', {
      columns: activeColumns,
      showGrid: activeShowGrid,
      snapEnabled: activeSnap,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  const gridGuides = Array.from({ length: activeColumns }, (_, idx) => idx + 1);

  return (
    <div ref={ref} role="region" aria-label="Fluid Grid Snap Canvas" {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Grid3x3 aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Fluid Grid Canvas
          </span>
          <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
            {activeColumns} cols · {activeSnap ? 'Snap On' : 'Freeform'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div role="group" aria-label="Column count" className="prism-well p-0.5 rounded-full inline-flex items-center gap-0.5">
            {COLUMN_OPTIONS.map((col) => (
              <button
                key={col}
                type="button"
                aria-pressed={activeColumns === col}
                onClick={() => handleColumns(col)}
                className={cx(
                  'prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold cursor-pointer',
                  activeColumns === col ? 'prism-btn-primary' : 'prism-btn-secondary'
                )}
              >
                {col}c
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={activeShowGrid}
            onClick={handleToggleGrid}
            className={cx(
              'prism-focus-ring px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1 cursor-pointer',
              activeShowGrid ? 'prism-btn-primary' : 'prism-btn-secondary'
            )}
          >
            <Grid3x3 aria-hidden="true" className="w-3.5 h-3.5" />
            <span>{activeShowGrid ? 'Grid On' : 'Grid Off'}</span>
          </button>

          <button
            type="button"
            aria-pressed={activeSnap}
            onClick={handleToggleSnap}
            className={cx(
              'prism-focus-ring px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1 cursor-pointer',
              activeSnap ? 'prism-btn-primary' : 'prism-btn-secondary'
            )}
          >
            <Magnet aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Snap</span>
          </button>
        </div>
      </div>

      <div className="prism-well relative rounded-xl p-3 min-h-[180px] overflow-hidden">
        {activeShowGrid ? (
          <div
            aria-hidden="true"
            data-testid="fluid-grid-overlay"
            className="pointer-events-none absolute inset-3 grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${activeColumns}, minmax(0, 1fr))` }}
          >
            {gridGuides.map((col) => (
              <div
                key={col}
                className="h-full rounded-sm border border-dashed opacity-45"
                style={STYLE_BORDER_DIVIDER}
              />
            ))}
          </div>
        ) : null}

        {children ? (
          <div className="relative z-10">{children}</div>
        ) : (
          <div
            className="relative z-10 grid gap-2"
            style={{ gridTemplateColumns: `repeat(${activeColumns}, minmax(0, 1fr))` }}
          >
            {blocks.map((block) => {
              const safeStart = clampNumber(block.colStart, 1, activeColumns, 1);
              const safeSpan = clampNumber(block.colSpan, 1, activeColumns - safeStart + 1, 1);
              const isSelected = activeSelected === block.id;
              return (
                <button
                  key={block.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(block.id)}
                  className={cx(
                    'prism-focus-ring prism-crystal rounded-xl p-2.5 text-left flex flex-col justify-between min-h-[56px] cursor-pointer border',
                    isSelected ? 'ring-2 ring-[var(--prism-primary-main)]' : ''
                  )}
                  style={{
                    gridColumn: `${safeStart} / span ${safeSpan}`,
                    gridRow: `${Math.max(1, block.rowStart)} / span ${Math.max(1, block.rowSpan)}`,
                    borderColor: isSelected ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
                  }}
                >
                  <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
                    {block.label}
                  </span>
                  <span className="text-[10px] font-mono" style={STYLE_TEXT_SECONDARY}>
                    col {safeStart} · span {safeSpan}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export const FluidGridSnapCanvas = /*#__PURE__*/ memoWithDisplayName(
  FluidGridSnapCanvasInner,
  'FluidGridSnapCanvas'
);
