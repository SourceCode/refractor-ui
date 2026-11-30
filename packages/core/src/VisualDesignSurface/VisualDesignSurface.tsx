'use client';

import { useState } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface DesignSurfaceNode {
  readonly id: string;
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface VisualDesignSurfaceProps extends BaseProps<HTMLDivElement> {
  /** Positioned design-time controls rendered on the WYSIWYG canvas. */
  nodes: ReadonlyArray<DesignSurfaceNode>;
  /** Controlled selected node ids (supports multi-select). */
  selectedIds?: ReadonlyArray<string>;
  /** Fired when selection changes via click or Shift+click. */
  onSelectionChange?: (ids: string[]) => void;
  /** Snap grid pitch in pixels (default: 16). */
  gridSizePx?: number;
  /** Displays smart alignment snap-lines when nodes share X/Y edges (default: true). */
  showSnapLines?: boolean;
  /** Canvas minimum height in pixels (default: 240). */
  heightPx?: number;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('visual-design-surface');
const ADORNER_HANDLES: ReadonlyArray<{ id: string; posClass: string }> = /*#__PURE__*/ Object.freeze([
  { id: 'nw', posClass: '-top-1 -left-1' },
  { id: 'n', posClass: '-top-1 left-1/2 -translate-x-1/2' },
  { id: 'ne', posClass: '-top-1 -right-1' },
  { id: 'e', posClass: 'top-1/2 -right-1 -translate-y-1/2' },
  { id: 'se', posClass: '-bottom-1 -right-1' },
  { id: 's', posClass: '-bottom-1 left-1/2 -translate-x-1/2' },
  { id: 'sw', posClass: '-bottom-1 -left-1' },
  { id: 'w', posClass: 'top-1/2 -left-1 -translate-y-1/2' },
]);

function VisualDesignSurfaceInner({
  nodes,
  selectedIds,
  onSelectionChange,
  gridSizePx = 16,
  showSnapLines = true,
  heightPx = 240,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: VisualDesignSurfaceProps) {
  const override = useComponentOverride('VisualDesignSurface');
  const [internalSelected, setInternalSelected] = useState<string[]>(() =>
    nodes[0] ? [nodes[0].id] : []
  );

  const activeIds = selectedIds ?? internalSelected;
  const activeSet = new Set(activeIds);

  const handleSelect = (id: string, additive: boolean) => {
    const next = additive
      ? activeSet.has(id)
        ? activeIds.filter((item) => item !== id)
        : [...activeIds, id]
      : [id];
    if (selectedIds === undefined) setInternalSelected(next);
    onSelectionChange?.(next);
  };

  const primarySelected = nodes.find((n) => activeSet.has(n.id));
  const alignedX =
    showSnapLines && primarySelected
      ? nodes.some((n) => n.id !== primarySelected.id && Math.abs(n.x - primarySelected.x) <= 2)
      : false;
  const alignedY =
    showSnapLines && primarySelected
      ? nodes.some((n) => n.id !== primarySelected.id && Math.abs(n.y - primarySelected.y) <= 2)
      : false;

  const safeGrid = Math.max(8, Math.min(48, Math.round(gridSizePx)));

  const merged = mergeProps({
    themeTarget: themeProps('VisualDesignSurface', {
      selectedCount: activeIds.length,
    }),
    baseClassName: `${ROOT_CLASS} prism-well relative rounded-2xl overflow-hidden border`,
    overrideClassName: override?.className,
    userClassName: className,
    baseStyle: {
      minHeight: `${Math.max(160, heightPx)}px`,
      borderColor: 'var(--prism-border-divider)',
      backgroundImage:
        'radial-gradient(circle, rgba(var(--prism-ink-rgb, 15, 23, 42), 0.22) 1px, transparent 1px)',
      backgroundSize: `${safeGrid}px ${safeGrid}px`,
    },
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Visual Design Surface" {...rest} {...merged}>
      {alignedX && primarySelected ? (
        <div
          aria-hidden="true"
          data-snap-axis="x"
          className="pointer-events-none absolute top-0 bottom-0 w-px z-10"
          style={{ left: `${primarySelected.x}px`, background: 'var(--prism-primary)' }}
        />
      ) : null}
      {alignedY && primarySelected ? (
        <div
          aria-hidden="true"
          data-snap-axis="y"
          className="pointer-events-none absolute left-0 right-0 h-px z-10"
          style={{ top: `${primarySelected.y}px`, background: 'var(--prism-secondary)' }}
        />
      ) : null}

      {nodes.map((node) => {
        const isSelected = activeSet.has(node.id);
        return (
          <button
            key={node.id}
            type="button"
            aria-pressed={isSelected}
            onClick={(e) => handleSelect(node.id, e.shiftKey)}
            className={`prism-slab prism-focus-prismatic absolute rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer flex items-center justify-center ${
              isSelected ? 'ring-2' : ''
            }`}
            style={{
              left: `${node.x}px`,
              top: `${node.y}px`,
              width: `${node.width}px`,
              height: `${node.height}px`,
              borderColor: isSelected ? 'var(--prism-primary)' : 'var(--prism-border-divider)',
              ...STYLE_TEXT_PRIMARY,
            }}
          >
            <span className="truncate">{node.label}</span>
            {isSelected
              ? ADORNER_HANDLES.map((h) => (
                  <span
                    key={h.id}
                    aria-hidden="true"
                    data-resize-handle={h.id}
                    className={`absolute w-2 h-2 rounded-xs ${h.posClass}`}
                    style={{ background: 'var(--prism-primary)' }}
                  />
                ))
              : null}
          </button>
        );
      })}

      <div
        className="absolute bottom-2 right-2.5 text-[10px] font-mono px-2 py-0.5 rounded-full prism-crystal"
        style={STYLE_TEXT_SECONDARY}
      >
        Grid {safeGrid}px · {activeIds.length} selected
      </div>
    </div>
  );
}

export const VisualDesignSurface = /*#__PURE__*/ memoWithDisplayName(
  VisualDesignSurfaceInner,
  'VisualDesignSurface'
);
