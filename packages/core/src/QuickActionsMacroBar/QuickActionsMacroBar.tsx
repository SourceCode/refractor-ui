'use client';

import { useState } from 'react';
import { CheckCircle2, Compass, Layers, Sparkles, Wand2, Zap } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type QuickMacroId = 'auto-tone' | 'straighten' | 'flatten' | 'clean-up-diagram';

export interface QuickMacroItem {
  id: QuickMacroId;
  label: string;
  previewDescription: string;
  disabled?: boolean;
}

type QuickActionsMacroBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface QuickActionsMacroBarProps extends QuickActionsMacroBarBaseProps {
  /** Custom macro workflow list. */
  macros?: ReadonlyArray<QuickMacroItem>;
  /** Fired when a one-click macro workflow is executed. */
  onRunMacro?: (macroId: QuickMacroId) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('quick-actions-macro-bar');

export const DEFAULT_QUICK_MACROS: ReadonlyArray<QuickMacroItem> = [
  {
    id: 'auto-tone',
    label: 'Auto-Tone',
    previewDescription: 'Balances white point, shadows, and midtone contrast automatically.',
  },
  {
    id: 'straighten',
    label: 'Straighten',
    previewDescription: 'Detects horizon tilt and rotates canvas to level alignment.',
  },
  {
    id: 'flatten',
    label: 'Flatten',
    previewDescription: 'Merges all visible layers into a single composite raster layer.',
  },
  {
    id: 'clean-up-diagram',
    label: 'Clean Up Diagram',
    previewDescription: 'Snaps connectors to grid, distributes nodes, and removes overlaps.',
  },
];

function renderMacroIcon(id: QuickMacroId) {
  switch (id) {
    case 'auto-tone':
      return <Wand2 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'straighten':
      return <Compass className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'flatten':
      return <Layers className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'clean-up-diagram':
      return <Sparkles className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
  }
}

function QuickActionsMacroBarInner({
  macros = DEFAULT_QUICK_MACROS,
  onRunMacro,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: QuickActionsMacroBarProps) {
  const override = useComponentOverride('QuickActionsMacroBar');
  const [hoveredMacro, setHoveredMacro] = useState<QuickMacroItem | null>(null);
  const [lastRun, setLastRun] = useState<{ label: string; count: number } | null>(null);

  const runMacro = (macro: QuickMacroItem) => {
    setLastRun((prev) => ({
      label: macro.label,
      count: prev ? prev.count + 1 : 1,
    }));
    onRunMacro?.(macro.id);
  };

  const merged = mergeProps({
    themeTarget: themeProps('QuickActionsMacroBar', { count: macros.length }),
    baseClassName: cx(
      ROOT_CLASS,
      'prism-slab rounded-2xl p-2.5 flex flex-col gap-2 border'
    ),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div
      ref={ref}
      role="toolbar"
      aria-label="Quick actions macro bar"
      {...rest}
      {...merged}
      style={{ ...STYLE_BORDER_DIVIDER, ...merged.style }}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <div className="flex items-center gap-1.5 mr-1">
          <Zap className="w-3.5 h-3.5 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Macros
          </span>
        </div>

        {macros.map((macro) => {
          const isHovered = hoveredMacro?.id === macro.id;
          return (
            <button
              key={macro.id}
              type="button"
              disabled={macro.disabled}
              onClick={() => runMacro(macro)}
              onMouseEnter={() => setHoveredMacro(macro)}
              onMouseLeave={() => setHoveredMacro(null)}
              onFocus={() => setHoveredMacro(macro)}
              onBlur={() => setHoveredMacro(null)}
              className={cx(
                'h-8 px-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 transition-colors focus-visible:outline-none focus-visible:ring-2',
                isHovered ? 'shadow-sm' : 'prism-chip'
              )}
              style={isHovered ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
            >
              {renderMacroIcon(macro.id)}
              <span className="leading-none">{macro.label}</span>
            </button>
          );
        })}

        {lastRun !== null && (
          <div
            role="status"
            className="ml-auto inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg prism-chip"
            style={STYLE_SUCCESS_MAIN}
          >
            <CheckCircle2 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>
              Ran {lastRun.label} (#{lastRun.count})
            </span>
          </div>
        )}
      </div>

      <div
        className="text-xs px-2.5 py-1.5 rounded-xl prism-chip flex items-center gap-2 border"
        style={STYLE_BORDER_DIVIDER}
      >
        <span className="font-semibold uppercase tracking-wider shrink-0" style={STYLE_PRIMARY_MAIN}>
          Preview
        </span>
        <span style={STYLE_TEXT_SECONDARY}>
          {hoveredMacro
            ? hoveredMacro.previewDescription
            : 'Hover or focus a macro action to preview its automated workflow.'}
        </span>
      </div>
    </div>
  );
}

export const QuickActionsMacroBar = /*#__PURE__*/ memoWithDisplayName(
  QuickActionsMacroBarInner,
  'QuickActionsMacroBar'
);
