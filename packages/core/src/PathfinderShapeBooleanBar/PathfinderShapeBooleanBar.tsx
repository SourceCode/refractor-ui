'use client';

import { useState } from 'react';
import { Combine, Layers } from 'lucide-react';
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

export type PathfinderOperation = 'unite' | 'minus-front' | 'intersect' | 'exclude' | 'flatten-expand';

export interface PathfinderShapeBooleanBarProps extends BaseProps<HTMLDivElement> {
  /** Number of currently selected overlapping vector shapes. */
  selectedCount?: number;
  /** Initial active or last-executed pathfinder operation. */
  defaultOperation?: PathfinderOperation;
  /** Disables all boolean geometry buttons. */
  disabled?: boolean;
  /** Fired whenever a user triggers a pathfinder boolean operation. */
  onOperation?: (operation: PathfinderOperation) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('pathfinder-shape-boolean-bar');

interface OpDef {
  id: PathfinderOperation;
  label: string;
}

const OPERATIONS: ReadonlyArray<OpDef> = [
  { id: 'unite', label: 'Unite' },
  { id: 'minus-front', label: 'Minus Front' },
  { id: 'intersect', label: 'Intersect' },
  { id: 'exclude', label: 'Exclude' },
  { id: 'flatten-expand', label: 'Flatten / Expand' },
];

function renderOpIcon(op: PathfinderOperation) {
  const cls = 'w-3.5 h-3.5 block shrink-0 prism-contain-box';
  switch (op) {
    case 'unite':
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.25" />
          <rect x="6" y="6" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.25" />
        </svg>
      );
    case 'minus-front':
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.25" />
          <rect x="6" y="6" width="8" height="8" rx="1" strokeDasharray="2 1.5" />
        </svg>
      );
    case 'intersect':
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" rx="1" />
          <rect x="6" y="6" width="8" height="8" rx="1" />
          <rect x="6" y="6" width="4" height="4" fill="currentColor" />
        </svg>
      );
    case 'exclude':
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.25" />
          <rect x="6" y="6" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.25" />
          <rect x="6" y="6" width="4" height="4" fill="none" strokeDasharray="1.5 1" />
        </svg>
      );
    case 'flatten-expand':
      return <Layers className={cls} aria-hidden="true" />;
  }
}

function PathfinderShapeBooleanBarInner({
  selectedCount = 2,
  defaultOperation,
  disabled = false,
  onOperation,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: PathfinderShapeBooleanBarProps) {
  const override = useComponentOverride('PathfinderShapeBooleanBar');
  const [activeOp, setActiveOp] = useState<PathfinderOperation | null>(defaultOperation ?? null);

  const booleanDisabled = disabled || selectedCount < 2;

  const triggerOp = (op: PathfinderOperation) => {
    setActiveOp(op);
    onOperation?.(op);
  };

  const activeLabel = OPERATIONS.find((item) => item.id === activeOp)?.label ?? 'Ready';

  const merged = mergeProps({
    themeTarget: themeProps('PathfinderShapeBooleanBar', { activeOp: activeOp ?? 'none', selectedCount }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3 flex flex-wrap items-center gap-2'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center gap-1.5 mr-1 shrink-0">
        <Combine className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider leading-none" style={STYLE_TEXT_SECONDARY}>
          Pathfinder
        </span>
      </div>

      <div role="group" aria-label="Pathfinder boolean operations" className="flex flex-wrap items-center gap-1.5">
        {OPERATIONS.map((op) => {
          const isActive = activeOp === op.id;
          const isDisabled = op.id === 'flatten-expand' ? disabled || selectedCount < 1 : booleanDisabled;
          return (
            <button
              key={op.id}
              type="button"
              disabled={isDisabled}
              aria-pressed={isActive}
              onClick={() => triggerOp(op.id)}
              className="prism-chip h-8 px-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
              style={isActive ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
            >
              {renderOpIcon(op.id)}
              <span>{op.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="ml-auto text-[11px] font-mono px-2.5 py-1 rounded-lg border shrink-0"
        style={STYLE_BORDER_DIVIDER}
      >
        <span style={STYLE_TEXT_SECONDARY}>{selectedCount} shapes · </span>
        <span style={STYLE_TEXT_PRIMARY}>{activeLabel}</span>
      </div>
    </div>
  );
}

export const PathfinderShapeBooleanBar = /*#__PURE__*/ memoWithDisplayName(
  PathfinderShapeBooleanBarInner,
  'PathfinderShapeBooleanBar'
);
