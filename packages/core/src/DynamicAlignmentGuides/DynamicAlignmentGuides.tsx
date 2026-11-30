'use client';

import { useCallback, useId, useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Ruler } from 'lucide-react';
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

export interface AlignmentCanvasObject {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DynamicAlignmentGuidesProps extends BaseProps<HTMLDivElement> {
  /** Canvas objects to evaluate alignment guides and gaps between. */
  objects?: ReadonlyArray<AlignmentCanvasObject>;
  /** Controlled active/moving object ID. */
  activeObjectId?: string;
  /** Initial uncontrolled active object ID. */
  defaultActiveObjectId?: string;
  /** Callback when the active object changes. */
  onActiveObjectChange?: (id: string) => void;
  /** Alignment snap tolerance in pixels (defaults to `4`). */
  tolerancePx?: number;
  /** Toggle visibility of pixel-gap badges (defaults to `true`). */
  showGapBadges?: boolean;
  /** Callback invoked whenever the active object is nudged. */
  onNudge?: (updated: AlignmentCanvasObject) => void;
  /** Disables selection and nudging. */
  disabled?: boolean;
}

interface GuideLine {
  id: string;
  orientation: 'horizontal' | 'vertical';
  position: number;
  label: string;
}

interface GapBadge {
  id: string;
  x: number;
  y: number;
  distancePx: number;
}

const DEFAULT_OBJECTS: ReadonlyArray<AlignmentCanvasObject> = [
  { id: 'obj-header', label: 'Header Frame', x: 32, y: 24, width: 124, height: 52 },
  { id: 'obj-metrics', label: 'KPI Card', x: 188, y: 24, width: 120, height: 52 },
  { id: 'obj-chart', label: 'Optical Chart', x: 32, y: 112, width: 124, height: 68 },
];

const STAGE_WIDTH = 360;
const STAGE_HEIGHT = 204;

const ROOT_CLASS = /*#__PURE__*/ stableClassName('dynamic-alignment-guides');
const STAGE_CLASS = /*#__PURE__*/ stableClassName('dynamic-alignment-guides', 'stage');

function DynamicAlignmentGuidesInner({
  objects = DEFAULT_OBJECTS,
  activeObjectId,
  defaultActiveObjectId,
  onActiveObjectChange,
  tolerancePx = 4,
  showGapBadges = true,
  onNudge,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: DynamicAlignmentGuidesProps) {
  const override = useComponentOverride('DynamicAlignmentGuides');
  const headingId = useId();

  const [positions, setPositions] = useState<ReadonlyArray<AlignmentCanvasObject>>(objects);
  const [selectedId, setSelectedId] = useControllableState<string>({
    value: activeObjectId,
    defaultValue: defaultActiveObjectId ?? objects[0]?.id ?? '',
    onChange: onActiveObjectChange,
  });

  const liveObjects = useMemo<ReadonlyArray<AlignmentCanvasObject>>(() => {
    const posById = new Map<string, AlignmentCanvasObject>();
    for (const item of positions) {
      posById.set(item.id, item);
    }
    return objects.map((obj) => posById.get(obj.id) ?? obj);
  }, [objects, positions]);

  const activeObj = useMemo<AlignmentCanvasObject | undefined>(
    () => liveObjects.find((o) => o.id === selectedId) ?? liveObjects[0],
    [liveObjects, selectedId]
  );

  const { guides, gaps } = useMemo<{
    guides: ReadonlyArray<GuideLine>;
    gaps: ReadonlyArray<GapBadge>;
  }>(() => {
    if (!activeObj) {
      return { guides: [], gaps: [] };
    }
    const foundGuides: GuideLine[] = [];
    const foundGaps: GapBadge[] = [];

    for (const other of liveObjects) {
      if (other.id === activeObj.id) {
        continue;
      }
      if (Math.abs(activeObj.x - other.x) <= tolerancePx) {
        foundGuides.push({
          id: `v-left-${other.id}`,
          orientation: 'vertical',
          position: other.x,
          label: 'Left aligned',
        });
      }
      if (Math.abs(activeObj.y - other.y) <= tolerancePx) {
        foundGuides.push({
          id: `h-top-${other.id}`,
          orientation: 'horizontal',
          position: other.y,
          label: 'Top aligned',
        });
      }
      const horizGap = other.x - (activeObj.x + activeObj.width);
      if (horizGap > 0 && Math.abs(activeObj.y - other.y) <= 32) {
        foundGaps.push({
          id: `gap-h-${other.id}`,
          x: activeObj.x + activeObj.width + horizGap / 2,
          y: activeObj.y + activeObj.height / 2,
          distancePx: Math.round(horizGap),
        });
      }
      const vertGap = other.y - (activeObj.y + activeObj.height);
      if (vertGap > 0 && Math.abs(activeObj.x - other.x) <= 32) {
        foundGaps.push({
          id: `gap-v-${other.id}`,
          x: activeObj.x + activeObj.width / 2,
          y: activeObj.y + activeObj.height + vertGap / 2,
          distancePx: Math.round(vertGap),
        });
      }
    }
    return { guides: foundGuides, gaps: foundGaps };
  }, [activeObj, liveObjects, tolerancePx]);

  const nudgeActive = useCallback(
    (dx: number, dy: number) => {
      if (disabled || !activeObj) {
        return;
      }
      const nextX = Math.max(0, Math.min(STAGE_WIDTH - activeObj.width, activeObj.x + dx));
      const nextY = Math.max(0, Math.min(STAGE_HEIGHT - activeObj.height, activeObj.y + dy));
      const updated: AlignmentCanvasObject = { ...activeObj, x: nextX, y: nextY };
      setPositions(liveObjects.map((o) => (o.id === activeObj.id ? updated : o)));
      onNudge?.(updated);
    },
    [activeObj, disabled, liveObjects, onNudge]
  );

  const handleObjectKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLButtonElement>) => {
      if (disabled || event.nativeEvent.isComposing) {
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        nudgeActive(-4, 0);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        nudgeActive(4, 0);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        nudgeActive(0, -4);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        nudgeActive(0, 4);
      }
    },
    [disabled, nudgeActive]
  );

  const merged = mergeProps({
    themeTarget: themeProps('DynamicAlignmentGuides', {
      guideCount: guides.length,
      disabled,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab flex flex-col gap-3 p-4 w-full max-w-full min-w-0`,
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            <Ruler className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Dynamic Alignment Guides
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {activeObj ? `Active: ${activeObj.label} (${activeObj.x}, ${activeObj.y})` : 'No objects'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1" role="group" aria-label="Nudge active object">
          <button
            type="button"
            disabled={disabled || !activeObj}
            aria-label="Nudge left"
            onClick={() => nudgeActive(-4, 0)}
            className="prism-btn-secondary prism-focus-ring w-7 h-7 inline-flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={disabled || !activeObj}
            aria-label="Nudge right"
            onClick={() => nudgeActive(4, 0)}
            className="prism-btn-secondary prism-focus-ring w-7 h-7 inline-flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={disabled || !activeObj}
            aria-label="Nudge up"
            onClick={() => nudgeActive(0, -4)}
            className="prism-btn-secondary prism-focus-ring w-7 h-7 inline-flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowUp aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={disabled || !activeObj}
            aria-label="Nudge down"
            onClick={() => nudgeActive(0, 4)}
            className="prism-btn-secondary prism-focus-ring w-7 h-7 inline-flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowDown aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        className={cx(
          STAGE_CLASS,
          'prism-well relative rounded-xl border overflow-hidden w-full max-w-[360px] h-[204px]'
        )}
        style={STYLE_BORDER_DIVIDER}
      >
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
          className="absolute inset-0 w-full h-full pointer-events-none prism-contain-box"
        >
          {guides.map((guide) =>
            guide.orientation === 'vertical' ? (
              <line
                key={guide.id}
                x1={guide.position}
                y1={0}
                x2={guide.position}
                y2={STAGE_HEIGHT}
                stroke="var(--prism-primary-main)"
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
            ) : (
              <line
                key={guide.id}
                x1={0}
                y1={guide.position}
                x2={STAGE_WIDTH}
                y2={guide.position}
                stroke="var(--prism-primary-main)"
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
            )
          )}
        </svg>

        {liveObjects.map((obj) => {
          const isSelected = activeObj?.id === obj.id;
          return (
            <button
              key={obj.id}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              data-testid={`align-obj-${obj.id}`}
              onClick={() => setSelectedId(obj.id)}
              onKeyDown={handleObjectKeyDown}
              className="prism-crystal prism-focus-ring absolute rounded-lg border px-2 py-1 text-left text-xs font-medium truncate cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                left: `${obj.x}px`,
                top: `${obj.y}px`,
                width: `${obj.width}px`,
                height: `${obj.height}px`,
                borderColor: isSelected ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
                color: 'var(--prism-text-primary)',
              }}
            >
              {obj.label}
            </button>
          );
        })}

        {showGapBadges &&
          gaps.map((gap) => (
            <span
              key={gap.id}
              data-testid={`gap-badge-${gap.id}`}
              className="prism-crystal absolute -translate-x-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold tabular-nums border pointer-events-none"
              style={{
                left: `${gap.x}px`,
                top: `${gap.y}px`,
                borderColor: 'var(--prism-primary-main)',
                color: 'var(--prism-primary-main)',
              }}
            >
              {gap.distancePx}px
            </span>
          ))}
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {guides.length} active guide{guides.length === 1 ? '' : 's'} · {gaps.length} gap badge
        {gaps.length === 1 ? '' : 's'}
      </div>
    </div>
  );
}

export const DynamicAlignmentGuides = /*#__PURE__*/ memoWithDisplayName(
  DynamicAlignmentGuidesInner,
  'DynamicAlignmentGuides'
);
