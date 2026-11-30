'use client';

import { useCallback, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { ChevronDown, ChevronUp, Map as MapIcon } from 'lucide-react';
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

export interface MinimapBoardItem {
  id: string;
  label: string;
  /** X coordinate percentage (0-100). */
  x: number;
  /** Y coordinate percentage (0-100). */
  y: number;
  /** Width percentage (2-100). */
  width: number;
  /** Height percentage (2-100). */
  height: number;
  tone?: 'primary' | 'secondary' | 'success' | 'warning' | 'info';
}

export interface MinimapViewport {
  /** Center X percentage (0-100). */
  x: number;
  /** Center Y percentage (0-100). */
  y: number;
  /** Viewport width percentage (10-100). */
  width: number;
  /** Viewport height percentage (10-100). */
  height: number;
}

export interface CanvasMinimapNavigatorProps extends BaseProps<HTMLDivElement> {
  /** Items rendered on the bird's-eye radar. */
  items?: ReadonlyArray<MinimapBoardItem>;
  /** Controlled viewport rectangle in percentage coordinates. */
  viewport?: MinimapViewport;
  /** Initial uncontrolled viewport rectangle. */
  defaultViewport?: MinimapViewport;
  /** Fired when user clicks or navigates on the radar. */
  onViewportChange?: (viewport: MinimapViewport) => void;
  /** Controlled collapsed state. */
  collapsed?: boolean;
  /** Initial uncontrolled collapsed state (defaults to `false`). */
  defaultCollapsed?: boolean;
  /** Fired when collapse state toggles. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Optional title displayed in the minimap header. */
  title?: string;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('canvas-minimap-navigator');
const RADAR_CLASS = /*#__PURE__*/ stableClassName('canvas-minimap-navigator', 'radar');

const DEFAULT_ITEMS: ReadonlyArray<MinimapBoardItem> = [
  { id: 'frame-intro', label: 'Intro Frame', x: 10, y: 12, width: 28, height: 22, tone: 'primary' },
  { id: 'cluster-ideas', label: 'Idea Cluster', x: 46, y: 18, width: 22, height: 28, tone: 'info' },
  { id: 'flow-arch', label: 'Architecture', x: 18, y: 52, width: 32, height: 24, tone: 'success' },
  { id: 'roadmap', label: 'Q4 Roadmap', x: 60, y: 56, width: 28, height: 24, tone: 'warning' },
];

const DEFAULT_VIEWPORT: MinimapViewport = {
  x: 42,
  y: 40,
  width: 34,
  height: 30,
};

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function getToneVar(tone?: MinimapBoardItem['tone']): string {
  switch (tone) {
    case 'secondary':
      return 'var(--prism-secondary-main)';
    case 'success':
      return 'var(--prism-success-main)';
    case 'warning':
      return 'var(--prism-warning-main)';
    case 'info':
      return 'var(--prism-info-main)';
    case 'primary':
    default:
      return 'var(--prism-primary-main)';
  }
}

function CanvasMinimapNavigatorInner({
  items = DEFAULT_ITEMS,
  viewport,
  defaultViewport = DEFAULT_VIEWPORT,
  onViewportChange,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  title = 'Board Minimap',
  className,
  style,
  xstyle,
  ref,
  ...rest
}: CanvasMinimapNavigatorProps) {
  const override = useComponentOverride('CanvasMinimapNavigator');
  const [activeViewport, setActiveViewport] = useControllableState<MinimapViewport>({
    value: viewport,
    defaultValue: defaultViewport,
    onChange: onViewportChange,
  });
  const [isCollapsed, setIsCollapsed] = useControllableState<boolean>({
    value: collapsed,
    defaultValue: defaultCollapsed,
    onChange: onCollapsedChange,
  });
  const [statusMessage, setStatusMessage] = useState<string>(
    `Viewport centered at ${Math.round(activeViewport.x)}%, ${Math.round(activeViewport.y)}%`
  );

  const clampedWidth = clamp(activeViewport.width, 10, 100);
  const clampedHeight = clamp(activeViewport.height, 10, 100);
  const halfW = clampedWidth / 2;
  const halfH = clampedHeight / 2;
  const clampedX = clamp(activeViewport.x, halfW, 100 - halfW);
  const clampedY = clamp(activeViewport.y, halfH, 100 - halfH);

  const navigateTo = useCallback(
    (nextX: number, nextY: number) => {
      const targetX = clamp(nextX, halfW, 100 - halfW);
      const targetY = clamp(nextY, halfH, 100 - halfH);
      const next: MinimapViewport = {
        x: Math.round(targetX),
        y: Math.round(targetY),
        width: clampedWidth,
        height: clampedHeight,
      };
      setActiveViewport(next);
      setStatusMessage(`Panned viewport to ${next.x}%, ${next.y}%`);
    },
    [clampedHeight, clampedWidth, halfH, halfW, setActiveViewport]
  );

  const handleRadarClick = useCallback(
    (event: ReactMouseEvent<HTMLButtonElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        navigateTo(50, 50);
        return;
      }
      const relX = ((event.clientX - rect.left) / rect.width) * 100;
      const relY = ((event.clientY - rect.top) / rect.height) * 100;
      navigateTo(relX, relY);
    },
    [navigateTo]
  );

  const merged = mergeProps({
    themeTarget: themeProps('CanvasMinimapNavigator', {
      collapsed: isCollapsed,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-2.5 flex flex-col gap-2 w-full max-w-[17rem] min-w-0 select-none`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label={title} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <MapIcon aria-hidden="true" className="w-3.5 h-3.5 shrink-0" style={STYLE_PRIMARY_MAIN} />
          <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
            {title}
          </span>
          <span className="font-mono text-[10px] shrink-0" style={STYLE_TEXT_SECONDARY}>
            ({items.length})
          </span>
        </div>
        <button
          type="button"
          aria-expanded={!isCollapsed}
          aria-label={isCollapsed ? 'Expand minimap' : 'Collapse minimap'}
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="prism-focus-ring prism-well h-6 w-6 rounded-md inline-flex items-center justify-center cursor-pointer border"
          style={STYLE_BORDER_DIVIDER}
        >
          {isCollapsed ? (
            <ChevronUp aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_TEXT_PRIMARY} />
          ) : (
            <ChevronDown aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_TEXT_PRIMARY} />
          )}
        </button>
      </div>

      {!isCollapsed ? (
        <>
          <button
            type="button"
            data-part="radar"
            aria-label="Board radar viewport — click to pan"
            onClick={handleRadarClick}
            className={cx(
              RADAR_CLASS,
              'prism-well prism-focus-ring relative w-full h-32 rounded-xl overflow-hidden border cursor-crosshair text-left'
            )}
            style={STYLE_BORDER_DIVIDER}
          >
            {items.map((item) => {
              const toneVar = getToneVar(item.tone);
              return (
                <span
                  key={item.id}
                  data-minimap-item={item.id}
                  title={item.label}
                  className="pointer-events-none absolute rounded-sm border"
                  style={{
                    left: `${clamp(item.x, 0, 96)}%`,
                    top: `${clamp(item.y, 0, 96)}%`,
                    width: `${clamp(item.width, 4, 100)}%`,
                    height: `${clamp(item.height, 4, 100)}%`,
                    backgroundColor: `color-mix(in srgb, ${toneVar} 28%, transparent)`,
                    borderColor: `color-mix(in srgb, ${toneVar} 65%, transparent)`,
                  }}
                />
              );
            })}

            <span
              data-part="viewport-rect"
              data-testid="minimap-viewport-rect"
              className="pointer-events-none absolute rounded-md border-2"
              style={{
                left: `${clampedX - halfW}%`,
                top: `${clampedY - halfH}%`,
                width: `${clampedWidth}%`,
                height: `${clampedHeight}%`,
                borderColor: 'var(--prism-primary-main)',
                backgroundColor: 'color-mix(in srgb, var(--prism-primary-main) 14%, transparent)',
              }}
            />
          </button>

          <div className="flex items-center justify-between gap-2 text-[10px] font-mono min-w-0">
            <span role="status" aria-live="polite" className="truncate" style={STYLE_TEXT_SECONDARY}>
              {statusMessage}
            </span>
            <button
              type="button"
              onClick={() => navigateTo(50, 50)}
              className="prism-focus-ring px-1.5 py-0.5 rounded border cursor-pointer shrink-0"
              style={{
                borderColor: 'var(--prism-divider)',
                color: 'var(--prism-primary-main)',
              }}
            >
              Center
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}

export const CanvasMinimapNavigator = /*#__PURE__*/ memoWithDisplayName(
  CanvasMinimapNavigatorInner,
  'CanvasMinimapNavigator'
);
