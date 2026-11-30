'use client';

import {
  useCallback,
  useEffect,
  useId,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { Eraser, Sparkles, Wand2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_ERROR_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface LaserTrailPoint {
  x: number;
  y: number;
}

export type LaserBeamColor = 'crimson' | 'primary' | 'amber' | 'emerald';

export interface LaserPointerTrailProps extends BaseProps<HTMLDivElement> {
  /** Controlled laser beam color token (`'crimson' | 'primary' | 'amber' | 'emerald'`). */
  beamColor?: LaserBeamColor;
  /** Initial uncontrolled laser beam color (defaults to `'crimson'`). */
  defaultBeamColor?: LaserBeamColor;
  /** Callback when beam color changes. */
  onBeamColorChange?: (color: LaserBeamColor) => void;
  /** Fade-out duration in milliseconds after pointer release (defaults to `1400`). */
  fadeDurationMs?: number;
  /** Callback invoked when a laser stroke finishes. */
  onStrokeComplete?: (points: ReadonlyArray<LaserTrailPoint>) => void;
  /** Disables drawing on the laser stage. */
  disabled?: boolean;
}

const STAGE_WIDTH = 360;
const STAGE_HEIGHT = 180;

const SAMPLE_STROKE: ReadonlyArray<LaserTrailPoint> = [
  { x: 42, y: 128 },
  { x: 108, y: 64 },
  { x: 186, y: 112 },
  { x: 264, y: 48 },
  { x: 318, y: 78 },
];

const BEAM_OPTIONS: ReadonlyArray<{ id: LaserBeamColor; label: string; token: string }> = [
  { id: 'crimson', label: 'Crimson', token: 'var(--prism-error-main)' },
  { id: 'primary', label: 'Prism', token: 'var(--prism-primary-main)' },
  { id: 'amber', label: 'Amber', token: 'var(--prism-warning-main)' },
  { id: 'emerald', label: 'Emerald', token: 'var(--prism-success-main)' },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('laser-pointer-trail');

function getBeamToken(color: LaserBeamColor): string {
  switch (color) {
    case 'crimson':
      return 'var(--prism-error-main)';
    case 'primary':
      return 'var(--prism-primary-main)';
    case 'amber':
      return 'var(--prism-warning-main)';
    case 'emerald':
      return 'var(--prism-success-main)';
  }
}

function LaserPointerTrailInner({
  beamColor,
  defaultBeamColor = 'crimson',
  onBeamColorChange,
  fadeDurationMs = 1400,
  onStrokeComplete,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: LaserPointerTrailProps) {
  const override = useComponentOverride('LaserPointerTrail');
  const headingId = useId();

  const [activeColor, setActiveColor] = useControllableState<LaserBeamColor>({
    value: beamColor,
    defaultValue: defaultBeamColor,
    onChange: onBeamColorChange,
  });

  const [points, setPoints] = useState<ReadonlyArray<LaserTrailPoint>>(SAMPLE_STROKE);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [fading, setFading] = useState<boolean>(false);

  useEffect(() => {
    if (!fading || points.length === 0) {
      return;
    }
    const timer = setTimeout(() => {
      setPoints([]);
      setFading(false);
    }, fadeDurationMs);
    return () => clearTimeout(timer);
  }, [fadeDurationMs, fading, points.length]);

  const toStageCoords = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>): LaserTrailPoint => {
      const rect = event.currentTarget.getBoundingClientRect();
      const width = rect.width > 0 ? rect.width : STAGE_WIDTH;
      const height = rect.height > 0 ? rect.height : STAGE_HEIGHT;
      const x = Math.max(0, Math.min(STAGE_WIDTH, ((event.clientX - rect.left) / width) * STAGE_WIDTH));
      const y = Math.max(0, Math.min(STAGE_HEIGHT, ((event.clientY - rect.top) / height) * STAGE_HEIGHT));
      return { x: Math.round(x), y: Math.round(y) };
    },
    []
  );

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (disabled) {
        return;
      }
      setFading(false);
      setIsDrawing(true);
      setPoints([toStageCoords(event)]);
    },
    [disabled, toStageCoords]
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (disabled || !isDrawing) {
        return;
      }
      const next = toStageCoords(event);
      setPoints((prev) => [...prev.slice(-39), next]);
    },
    [disabled, isDrawing, toStageCoords]
  );

  const handlePointerUp = useCallback(() => {
    if (disabled || !isDrawing) {
      return;
    }
    setIsDrawing(false);
    setFading(true);
    onStrokeComplete?.(points);
  }, [disabled, isDrawing, onStrokeComplete, points]);

  const handleDemoPulse = useCallback(() => {
    if (disabled) {
      return;
    }
    setFading(false);
    setPoints(SAMPLE_STROKE);
    onStrokeComplete?.(SAMPLE_STROKE);
    setFading(true);
  }, [disabled, onStrokeComplete]);

  const handleClear = useCallback(() => {
    if (disabled) {
      return;
    }
    setIsDrawing(false);
    setFading(false);
    setPoints([]);
  }, [disabled]);

  const polylinePoints = points.map((pt) => `${pt.x},${pt.y}`).join(' ');
  const tip = points.length > 0 ? points[points.length - 1] : null;
  const strokeToken = getBeamToken(activeColor);

  const merged = mergeProps({
    themeTarget: themeProps('LaserPointerTrail', {
      beamColor: activeColor,
      drawing: isDrawing,
      fading,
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
            style={STYLE_ERROR_MAIN}
          >
            <Wand2 className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Laser Pointer Trail
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              Drag on stage to draw a fading presenter beam
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div role="group" aria-label="Laser beam color" className="prism-well p-1 rounded-full inline-flex items-center gap-1">
            {BEAM_OPTIONS.map((opt) => {
              const selected = activeColor === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={disabled}
                  aria-pressed={selected}
                  onClick={() => setActiveColor(opt.id)}
                  className={cx(
                    'prism-focus-ring h-6 px-2.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
                    selected ? 'prism-crystal' : 'border-transparent'
                  )}
                  style={{
                    color: selected ? opt.token : 'var(--prism-text-secondary)',
                    borderColor: selected ? opt.token : 'transparent',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={handleDemoPulse}
            className="prism-btn-primary prism-focus-ring h-7 px-2.5 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Pulse</span>
          </button>

          <button
            type="button"
            disabled={disabled || points.length === 0}
            onClick={handleClear}
            aria-label="Clear trail"
            className="prism-btn-secondary prism-focus-ring h-7 px-2 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Eraser aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div
        data-testid="laser-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={cx(
          'prism-well relative rounded-xl border w-full max-w-[360px] h-[180px] select-none touch-none overflow-hidden',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-crosshair'
        )}
        style={STYLE_BORDER_DIVIDER}
      >
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
          className={cx(
            'w-full h-full prism-contain-box transition-opacity duration-500',
            fading ? 'opacity-20' : 'opacity-100'
          )}
        >
          {points.length > 1 && (
            <>
              <polyline
                points={polylinePoints}
                fill="none"
                stroke={strokeToken}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.28}
              />
              <polyline
                data-testid="laser-polyline"
                points={polylinePoints}
                fill="none"
                stroke={strokeToken}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}
          {tip && (
            <circle
              data-testid="laser-tip"
              cx={tip.x}
              cy={tip.y}
              r={4.5}
              fill={strokeToken}
            />
          )}
        </svg>
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {points.length > 0
          ? `Active trail: ${points.length} sample points (${activeColor})`
          : 'Trail faded — drag or click Pulse to highlight'}
      </div>
    </div>
  );
}

export const LaserPointerTrail = /*#__PURE__*/ memoWithDisplayName(
  LaserPointerTrailInner,
  'LaserPointerTrail'
);
