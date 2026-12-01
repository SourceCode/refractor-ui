'use client';

import { useState } from 'react';
import { GitMerge, PenTool, Scissors, Spline, Wand2 } from 'lucide-react';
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

export type VectorAnchorType = 'corner' | 'smooth' | 'symmetric';

export interface VectorPathAnchorBarProps extends BaseProps<HTMLDivElement> {
  /** Initial active anchor node type. */
  defaultAnchorType?: VectorAnchorType;
  /** Current selected path node count shown in the simplify controls. */
  nodeCount?: number;
  /** Initial simplify tolerance percentage (0-100). */
  defaultSimplifyTolerance?: number;
  /** Disables all path editing actions. */
  disabled?: boolean;
  /** Fired when anchor type switches between corner, smooth, and symmetric. */
  onAnchorTypeChange?: (anchorType: VectorAnchorType) => void;
  /** Fired when Split Path is clicked. */
  onSplitPath?: () => void;
  /** Fired when Join Path is clicked. */
  onJoinPath?: () => void;
  /** Fired when Simplify is applied with the tolerance and estimated target nodes. */
  onSimplify?: (tolerance: number, targetNodes: number) => void;
  /** Fired when Convert Shape to Curves is clicked. */
  onConvertToCurves?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('vector-path-anchor-bar');

interface AnchorDef {
  id: VectorAnchorType;
  label: string;
}

const ANCHOR_TYPES: ReadonlyArray<AnchorDef> = [
  { id: 'corner', label: 'Corner' },
  { id: 'smooth', label: 'Smooth' },
  { id: 'symmetric', label: 'Symmetric' },
];

function VectorPathAnchorBarInner({
  defaultAnchorType = 'smooth',
  nodeCount = 24,
  defaultSimplifyTolerance = 25,
  disabled = false,
  onAnchorTypeChange,
  onSplitPath,
  onJoinPath,
  onSimplify,
  onConvertToCurves,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: VectorPathAnchorBarProps) {
  const override = useComponentOverride('VectorPathAnchorBar');
  const [anchorType, setAnchorType] = useState<VectorAnchorType>(defaultAnchorType);
  const [simplifyTolerance, setSimplifyTolerance] = useState<number>(defaultSimplifyTolerance);
  const [converted, setConverted] = useState<boolean>(false);

  const estimatedNodes = Math.max(2, Math.round(nodeCount * (1 - (simplifyTolerance / 100) * 0.75)));

  const handleAnchorChange = (next: VectorAnchorType) => {
    setAnchorType(next);
    onAnchorTypeChange?.(next);
  };

  const handleConvert = () => {
    setConverted(true);
    onConvertToCurves?.();
  };

  const merged = mergeProps({
    themeTarget: themeProps('VectorPathAnchorBar', { anchorType, disabled }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3 flex flex-wrap items-center gap-2.5'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center gap-1.5 shrink-0">
        <PenTool className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider leading-none" style={STYLE_TEXT_SECONDARY}>
          Anchor
        </span>
      </div>

      <div
        role="group"
        aria-label="Bezier anchor type"
        className="prism-chip rounded-xl p-1 inline-flex items-center gap-1 border"
        style={STYLE_BORDER_DIVIDER}
      >
        {ANCHOR_TYPES.map((item) => {
          const active = anchorType === item.id;
          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              aria-pressed={active}
              onClick={() => handleAnchorChange(item.id)}
              className="h-7 px-2.5 rounded-lg text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
              style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          disabled={disabled}
          onClick={onSplitPath}
          className="prism-chip h-8 px-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
          style={STYLE_BORDER_DIVIDER}
        >
          <Scissors className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Split Path</span>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={onJoinPath}
          className="prism-chip h-8 px-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
          style={STYLE_BORDER_DIVIDER}
        >
          <GitMerge className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Join Path</span>
        </button>
      </div>

      <div
        className="prism-chip h-8 rounded-xl px-2.5 inline-flex items-center gap-2 border"
        style={STYLE_BORDER_DIVIDER}
      >
        <label className="flex items-center gap-1.5 text-xs">
          <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Simplify
          </span>
          <input
            type="range"
            aria-label="Simplify path tolerance"
            min={0}
            max={100}
            disabled={disabled}
            value={simplifyTolerance}
            onChange={(e) => setSimplifyTolerance(Number(e.target.value))}
            className="w-20 cursor-pointer disabled:cursor-not-allowed"
          />
          <span className="font-mono text-[11px] shrink-0" style={STYLE_TEXT_PRIMARY}>
            {estimatedNodes} pts
          </span>
        </label>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onSimplify?.(simplifyTolerance, estimatedNodes)}
          className="h-6 px-2 rounded-lg text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
          style={STYLE_BADGE_PRIMARY}
        >
          <Wand2 className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Apply</span>
        </button>
      </div>

      <button
        type="button"
        disabled={disabled}
        aria-pressed={converted}
        onClick={handleConvert}
        className="prism-chip h-8 px-3 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
        style={converted ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
      >
        <Spline className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
        <span>Convert Shape to Curves</span>
      </button>
    </div>
  );
}

export const VectorPathAnchorBar = /*#__PURE__*/ memoWithDisplayName(
  VectorPathAnchorBarInner,
  'VectorPathAnchorBar'
);
