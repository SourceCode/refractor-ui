'use client';

import { useCallback } from 'react';
import { Grid3X3, Magnet, Ruler, SlidersHorizontal } from 'lucide-react';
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

export type CanvasGridStyle = 'dots' | 'lines' | 'isometric' | 'blank';

export interface CanvasGridSnapConfig {
  gridStyle: CanvasGridStyle;
  snapToGrid: boolean;
  alignmentGuides: boolean;
}

export interface CanvasGridSnapPopoverProps extends BaseProps<HTMLDivElement> {
  /** Controlled grid and snap configuration. */
  config?: CanvasGridSnapConfig;
  /** Initial uncontrolled grid and snap configuration. */
  defaultConfig?: CanvasGridSnapConfig;
  /** Fired whenever grid style or snap toggles change. */
  onConfigChange?: (config: CanvasGridSnapConfig) => void;
  /** Controlled popover open state. */
  open?: boolean;
  /** Initial uncontrolled popover open state (defaults to `true`). */
  defaultOpen?: boolean;
  /** Fired when popover open state toggles. */
  onOpenChange?: (open: boolean) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('canvas-grid-snap-popover');

const DEFAULT_CONFIG: CanvasGridSnapConfig = {
  gridStyle: 'dots',
  snapToGrid: true,
  alignmentGuides: true,
};

const GRID_STYLES: ReadonlyArray<{ id: CanvasGridStyle; label: string }> = [
  { id: 'dots', label: 'Dots' },
  { id: 'lines', label: 'Lines' },
  { id: 'isometric', label: 'Isometric' },
  { id: 'blank', label: 'Blank' },
];

function CanvasGridSnapPopoverInner({
  config,
  defaultConfig = DEFAULT_CONFIG,
  onConfigChange,
  open,
  defaultOpen = true,
  onOpenChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: CanvasGridSnapPopoverProps) {
  const override = useComponentOverride('CanvasGridSnapPopover');
  const [activeConfig, setActiveConfig] = useControllableState<CanvasGridSnapConfig>({
    value: config,
    defaultValue: defaultConfig,
    onChange: onConfigChange,
  });
  const [isOpen, setIsOpen] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const updateConfig = useCallback(
    (patch: Partial<CanvasGridSnapConfig>) => {
      setActiveConfig({ ...activeConfig, ...patch });
    },
    [activeConfig, setActiveConfig]
  );

  const merged = mergeProps({
    themeTarget: themeProps('CanvasGridSnapPopover', {
      open: isOpen,
      gridStyle: activeConfig.gridStyle,
      snap: activeConfig.snapToGrid,
    }),
    baseClassName: `${ROOT_CLASS} relative inline-flex flex-col gap-2 w-full max-w-xs min-w-0 select-none`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Canvas grid and snap settings" {...rest} {...merged}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(!isOpen)}
        className="prism-slab prism-focus-ring h-9 px-3 rounded-xl inline-flex items-center justify-between gap-2 text-xs font-semibold cursor-pointer border"
        style={STYLE_BORDER_DIVIDER}
      >
        <span className="inline-flex items-center gap-1.5">
          <Grid3X3 aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_PRIMARY_MAIN} />
          <span style={STYLE_TEXT_PRIMARY}>Grid & Snap</span>
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase" style={STYLE_TEXT_SECONDARY}>
          <span>{activeConfig.gridStyle}</span>
          <SlidersHorizontal aria-hidden="true" className="w-3 h-3" />
        </span>
      </button>

      {isOpen ? (
        <div
          role="dialog"
          aria-label="Grid and snap configuration"
          className="prism-slab rounded-2xl p-3 flex flex-col gap-3 border"
          style={STYLE_BORDER_DIVIDER}
        >
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
              Background Grid
            </span>
            <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Grid style">
              {GRID_STYLES.map((item) => {
                const selected = activeConfig.gridStyle === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => updateConfig({ gridStyle: item.id })}
                    className={cx(
                      'prism-focus-ring h-8 rounded-lg text-xs font-medium border cursor-pointer transition-colors',
                      selected ? 'prism-btn-primary' : 'prism-well'
                    )}
                    style={selected ? undefined : STYLE_BORDER_DIVIDER}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
            <button
              type="button"
              role="switch"
              aria-checked={activeConfig.snapToGrid}
              onClick={() => updateConfig({ snapToGrid: !activeConfig.snapToGrid })}
              className="prism-focus-ring prism-well rounded-xl px-2.5 py-2 flex items-center justify-between gap-2 cursor-pointer border"
              style={STYLE_BORDER_DIVIDER}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={STYLE_TEXT_PRIMARY}>
                <Magnet aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_PRIMARY_MAIN} />
                Snap to Grid
              </span>
              <span
                className="font-mono text-[10px] font-semibold uppercase"
                style={activeConfig.snapToGrid ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
              >
                {activeConfig.snapToGrid ? 'On' : 'Off'}
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={activeConfig.alignmentGuides}
              onClick={() => updateConfig({ alignmentGuides: !activeConfig.alignmentGuides })}
              className="prism-focus-ring prism-well rounded-xl px-2.5 py-2 flex items-center justify-between gap-2 cursor-pointer border"
              style={STYLE_BORDER_DIVIDER}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={STYLE_TEXT_PRIMARY}>
                <Ruler aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_PRIMARY_MAIN} />
                Alignment Guides
              </span>
              <span
                className="font-mono text-[10px] font-semibold uppercase"
                style={activeConfig.alignmentGuides ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
              >
                {activeConfig.alignmentGuides ? 'On' : 'Off'}
              </span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export const CanvasGridSnapPopover = /*#__PURE__*/ memoWithDisplayName(
  CanvasGridSnapPopoverInner,
  'CanvasGridSnapPopover'
);
