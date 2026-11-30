'use client';

import { useState } from 'react';
import { Crosshair } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface CrosshairSamplePoint {
  timestamp: string;
  cpuPct: number;
  latencyMs: number;
  errorPct: number;
}

type SynchronizedCrosshairBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface SynchronizedCrosshairBarProps extends SynchronizedCrosshairBarBaseProps {
  /** Aligned time-series sample points across dashboard charts. */
  samples?: ReadonlyArray<CrosshairSamplePoint>;
  /** Initial active cursor index. */
  defaultIndex?: number;
  /** Callback fired as the synchronized crosshair scrubs across timestamps. */
  onScrub?: (index: number, sample: CrosshairSamplePoint) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('synchronized-crosshair-bar');

const DEFAULT_SAMPLES: ReadonlyArray<CrosshairSamplePoint> = [
  { timestamp: '19:20 UTC', cpuPct: 44, latencyMs: 118, errorPct: 0.1 },
  { timestamp: '19:25 UTC', cpuPct: 52, latencyMs: 142, errorPct: 0.3 },
  { timestamp: '19:30 UTC', cpuPct: 69, latencyMs: 210, errorPct: 1.1 },
  { timestamp: '19:35 UTC', cpuPct: 86, latencyMs: 395, errorPct: 4.2 },
  { timestamp: '19:40 UTC', cpuPct: 71, latencyMs: 224, errorPct: 1.4 },
  { timestamp: '19:45 UTC', cpuPct: 48, latencyMs: 130, errorPct: 0.2 },
];

function SynchronizedCrosshairBarInner({
  samples = DEFAULT_SAMPLES,
  defaultIndex = 3,
  onScrub,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SynchronizedCrosshairBarProps) {
  const override = useComponentOverride('SynchronizedCrosshairBar');
  const maxIdx = Math.max(0, samples.length - 1);
  const [cursorIndex, setCursorIndex] = useState<number>(() => clampNumber(defaultIndex, 0, maxIdx));

  const current = samples[cursorIndex] ?? samples[0] ?? null;

  const updateIndex = (nextIdx: number) => {
    const clamped = clampNumber(nextIdx, 0, maxIdx);
    setCursorIndex(clamped);
    const point = samples[clamped];
    if (point) onScrub?.(clamped, point);
  };

  const merged = mergeProps({
    themeTarget: themeProps('SynchronizedCrosshairBar', { index: cursorIndex }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Crosshair className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            Synchronized Crosshair
          </h3>
        </div>
        {current ? (
          <span className="prism-chip px-2 py-0.5 rounded-lg text-xs font-mono font-semibold" style={STYLE_PRIMARY_MAIN}>
            {current.timestamp}
          </span>
        ) : null}
      </div>

      <input
        type="range"
        aria-label="Scrub synchronized chart timestamp"
        min={0}
        max={maxIdx}
        step={1}
        value={cursorIndex}
        onChange={(e) => updateIndex(Number(e.target.value))}
        className="w-full cursor-pointer"
      />

      {current ? (
        <div
          aria-live="polite"
          className="prism-well rounded-xl p-3 grid grid-cols-3 gap-2 text-xs font-mono border"
          style={STYLE_BORDER_DIVIDER}
        >
          <div>
            <span className="block text-[11px]" style={STYLE_TEXT_SECONDARY}>CPU Load</span>
            <strong style={STYLE_TEXT_PRIMARY}>{current.cpuPct}%</strong>
          </div>
          <div>
            <span className="block text-[11px]" style={STYLE_TEXT_SECONDARY}>P99 Latency</span>
            <strong style={STYLE_TEXT_PRIMARY}>{current.latencyMs}ms</strong>
          </div>
          <div>
            <span className="block text-[11px]" style={STYLE_TEXT_SECONDARY}>Error Rate</span>
            <strong style={STYLE_TEXT_PRIMARY}>{current.errorPct.toFixed(1)}%</strong>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export const SynchronizedCrosshairBar = /*#__PURE__*/ memoWithDisplayName(
  SynchronizedCrosshairBarInner,
  'SynchronizedCrosshairBar'
);
