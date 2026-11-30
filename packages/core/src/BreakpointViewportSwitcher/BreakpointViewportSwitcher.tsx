'use client';

import { useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type ViewportBreakpoint = 'desktop' | 'tablet' | 'mobile' | 'custom';

export interface BreakpointViewportSwitcherProps extends BaseProps<HTMLDivElement> {
  /** Controlled active breakpoint preset. */
  viewport?: ViewportBreakpoint;
  /** Initial breakpoint preset when uncontrolled. */
  defaultViewport?: ViewportBreakpoint;
  /** Fired when breakpoint preset changes. */
  onViewportChange?: (viewport: ViewportBreakpoint, widthPx: number) => void;
  /** Controlled custom pixel width. */
  widthPx?: number;
  /** Initial pixel width when uncontrolled. */
  defaultWidthPx?: number;
  /** Fired when custom pixel width changes. */
  onWidthChange?: (widthPx: number) => void;
  /** Controlled mobile-only layout override toggle. */
  mobileOverride?: boolean;
  /** Fired when mobile-only layout override toggles. */
  onMobileOverrideChange?: (enabled: boolean) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('breakpoint-viewport-switcher');
const PRESET_WIDTHS: Record<Exclude<ViewportBreakpoint, 'custom'>, number> = {
  desktop: 1440,
  tablet: 768,
  mobile: 390,
};

function BreakpointViewportSwitcherInner({
  viewport: controlledViewport,
  defaultViewport = 'desktop',
  onViewportChange,
  widthPx: controlledWidth,
  defaultWidthPx = 1440,
  onWidthChange,
  mobileOverride: controlledMobileOverride,
  onMobileOverrideChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: BreakpointViewportSwitcherProps) {
  const override = useComponentOverride('BreakpointViewportSwitcher');
  const [internalViewport, setInternalViewport] = useState<ViewportBreakpoint>(defaultViewport);
  const [internalWidth, setInternalWidth] = useState<number>(defaultWidthPx);
  const [internalMobileOverride, setInternalMobileOverride] = useState<boolean>(false);

  const activeViewport = controlledViewport ?? internalViewport;
  const activeWidth = controlledWidth ?? internalWidth;
  const activeMobileOverride = controlledMobileOverride ?? internalMobileOverride;

  const selectPreset = (next: Exclude<ViewportBreakpoint, 'custom'>) => {
    const nextWidth = PRESET_WIDTHS[next];
    if (controlledViewport === undefined) setInternalViewport(next);
    if (controlledWidth === undefined) setInternalWidth(nextWidth);
    onViewportChange?.(next, nextWidth);
    onWidthChange?.(nextWidth);
  };

  const handleCustomWidth = (raw: string) => {
    const parsed = clampNumber(Number(raw), 320, 2560, 390);
    if (controlledViewport === undefined) setInternalViewport('custom');
    if (controlledWidth === undefined) setInternalWidth(parsed);
    onViewportChange?.('custom', parsed);
    onWidthChange?.(parsed);
  };

  const toggleMobileOverride = () => {
    const next = !activeMobileOverride;
    if (controlledMobileOverride === undefined) setInternalMobileOverride(next);
    onMobileOverrideChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('BreakpointViewportSwitcher', {
      viewport: activeViewport,
      mobileOverride: activeMobileOverride,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Breakpoint Viewport Switcher" {...rest} {...merged}>
      <div role="group" aria-label="Viewport breakpoints" className="prism-well p-1 rounded-full inline-flex items-center gap-1">
        <button
          type="button"
          aria-pressed={activeViewport === 'desktop'}
          onClick={() => selectPreset('desktop')}
          className={cx(
            'prism-focus-ring px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer',
            activeViewport === 'desktop' ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
          )}
        >
          <Monitor aria-hidden="true" className="w-3.5 h-3.5" />
          <span>Desktop</span>
        </button>
        <button
          type="button"
          aria-pressed={activeViewport === 'tablet'}
          onClick={() => selectPreset('tablet')}
          className={cx(
            'prism-focus-ring px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer',
            activeViewport === 'tablet' ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
          )}
        >
          <Tablet aria-hidden="true" className="w-3.5 h-3.5" />
          <span>Tablet</span>
        </button>
        <button
          type="button"
          aria-pressed={activeViewport === 'mobile'}
          onClick={() => selectPreset('mobile')}
          className={cx(
            'prism-focus-ring px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer',
            activeViewport === 'mobile' ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
          )}
        >
          <Smartphone aria-hidden="true" className="w-3.5 h-3.5" />
          <span>Mobile</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="inline-flex items-center gap-1.5 text-xs" style={STYLE_TEXT_SECONDARY}>
          <span>Width</span>
          <input
            type="number"
            min={320}
            max={2560}
            aria-label="Custom viewport width in pixels"
            value={activeWidth}
            onChange={(e) => handleCustomWidth(e.target.value)}
            className="prism-input prism-focus-ring w-20 px-2 py-1 rounded-lg font-mono text-xs tabular-nums"
            style={STYLE_TEXT_PRIMARY}
          />
          <span className="font-mono text-[11px]">px</span>
        </label>

        <button
          type="button"
          role="switch"
          aria-checked={activeMobileOverride}
          onClick={toggleMobileOverride}
          className={cx(
            'prism-focus-ring px-3 py-1 rounded-full text-xs font-medium cursor-pointer',
            activeMobileOverride ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
          )}
        >
          Mobile-only Layout: {activeMobileOverride ? 'On' : 'Off'}
        </button>
      </div>
    </div>
  );
}

export const BreakpointViewportSwitcher = /*#__PURE__*/ memoWithDisplayName(
  BreakpointViewportSwitcherInner,
  'BreakpointViewportSwitcher'
);
