'use client';

import { useCallback } from 'react';
import { Focus, Maximize2, Minus, Plus, RotateCcw } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_BORDER_DIVIDER, STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface CanvasZoomFitHudProps extends BaseProps<HTMLDivElement> {
  /** Controlled zoom percentage (e.g. `100` for 100%). */
  zoom?: number;
  /** Initial uncontrolled zoom percentage (defaults to `100`). */
  defaultZoom?: number;
  /** Minimum zoom percentage (defaults to `10`). */
  minZoom?: number;
  /** Maximum zoom percentage (defaults to `400`). */
  maxZoom?: number;
  /** Step increment for zoom in/out buttons (defaults to `10`). */
  step?: number;
  /** Whether a canvas selection currently exists (enables Zoom to Selection). */
  hasSelection?: boolean;
  /** Fired whenever zoom percentage changes. */
  onZoomChange?: (zoom: number) => void;
  /** Fired when Fit All is clicked. */
  onFitAll?: () => void;
  /** Fired when Zoom to Selection is clicked. */
  onZoomToSelection?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('canvas-zoom-fit-hud');

function clampZoom(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return 100;
  return Math.min(max, Math.max(min, Math.round(val)));
}

function CanvasZoomFitHudInner({
  zoom,
  defaultZoom = 100,
  minZoom = 10,
  maxZoom = 400,
  step = 10,
  hasSelection = true,
  onZoomChange,
  onFitAll,
  onZoomToSelection,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: CanvasZoomFitHudProps) {
  const override = useComponentOverride('CanvasZoomFitHud');
  const [currentZoom, setCurrentZoom] = useControllableState<number>({
    value: zoom,
    defaultValue: defaultZoom,
    onChange: onZoomChange,
  });

  const safeZoom = clampZoom(currentZoom, minZoom, maxZoom);
  const canZoomOut = safeZoom > minZoom;
  const canZoomIn = safeZoom < maxZoom;

  const handleZoomOut = useCallback(() => {
    setCurrentZoom(clampZoom(safeZoom - step, minZoom, maxZoom));
  }, [maxZoom, minZoom, safeZoom, setCurrentZoom, step]);

  const handleZoomIn = useCallback(() => {
    setCurrentZoom(clampZoom(safeZoom + step, minZoom, maxZoom));
  }, [maxZoom, minZoom, safeZoom, setCurrentZoom, step]);

  const handleReset = useCallback(() => {
    setCurrentZoom(clampZoom(100, minZoom, maxZoom));
  }, [maxZoom, minZoom, setCurrentZoom]);

  const handleFitAll = useCallback(() => {
    setCurrentZoom(clampZoom(75, minZoom, maxZoom));
    onFitAll?.();
  }, [maxZoom, minZoom, onFitAll, setCurrentZoom]);

  const handleZoomSelection = useCallback(() => {
    if (!hasSelection) return;
    setCurrentZoom(clampZoom(150, minZoom, maxZoom));
    onZoomToSelection?.();
  }, [hasSelection, maxZoom, minZoom, onZoomToSelection, setCurrentZoom]);

  const merged = mergeProps({
    themeTarget: themeProps('CanvasZoomFitHud', {
      zoom: safeZoom,
      hasSelection,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-full px-2 py-1.5 inline-flex flex-wrap items-center gap-1 max-w-full min-w-0 select-none`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="toolbar" aria-label="Canvas zoom controls" {...rest} {...merged}>
      <button
        type="button"
        aria-label="Zoom out"
        disabled={!canZoomOut}
        onClick={handleZoomOut}
        className="prism-focus-ring prism-well h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 border"
        style={STYLE_BORDER_DIVIDER}
      >
        <Minus aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_TEXT_PRIMARY} />
      </button>

      <button
        type="button"
        aria-label="Reset zoom to 100%"
        onClick={handleReset}
        className="prism-focus-ring px-2.5 h-7 rounded-full font-mono text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
        style={STYLE_TEXT_PRIMARY}
      >
        <span data-testid="canvas-zoom-value">{safeZoom}%</span>
        <RotateCcw aria-hidden="true" className="w-3 h-3 opacity-70" style={STYLE_TEXT_SECONDARY} />
      </button>

      <button
        type="button"
        aria-label="Zoom in"
        disabled={!canZoomIn}
        onClick={handleZoomIn}
        className="prism-focus-ring prism-well h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 border"
        style={STYLE_BORDER_DIVIDER}
      >
        <Plus aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_TEXT_PRIMARY} />
      </button>

      <span aria-hidden="true" className="h-4 w-px mx-0.5" style={{ backgroundColor: 'var(--prism-divider)' }} />

      <button
        type="button"
        aria-label="Fit all to screen"
        onClick={handleFitAll}
        className="prism-focus-ring prism-well h-7 px-2 rounded-full text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer border"
        style={STYLE_BORDER_DIVIDER}
      >
        <Maximize2 aria-hidden="true" className="w-3 h-3" style={STYLE_TEXT_SECONDARY} />
        <span style={STYLE_TEXT_PRIMARY}>Fit All</span>
      </button>

      <button
        type="button"
        aria-label="Zoom to selection"
        disabled={!hasSelection}
        onClick={handleZoomSelection}
        className="prism-focus-ring prism-well h-7 px-2 rounded-full text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 border"
        style={STYLE_BORDER_DIVIDER}
      >
        <Focus aria-hidden="true" className="w-3 h-3" style={STYLE_TEXT_SECONDARY} />
        <span style={STYLE_TEXT_PRIMARY}>Selection</span>
      </button>
    </div>
  );
}

export const CanvasZoomFitHud = /*#__PURE__*/ memoWithDisplayName(
  CanvasZoomFitHudInner,
  'CanvasZoomFitHud'
);
