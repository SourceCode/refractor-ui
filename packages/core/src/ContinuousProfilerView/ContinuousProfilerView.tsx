'use client';

import { useState } from 'react';
import { Flame } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import {
  STYLE_BG_ERROR,
  STYLE_BG_PRIMARY,
  STYLE_BG_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type ProfilerDimension = 'cpu' | 'heap' | 'locks';

export interface ProfilerHotspotFrame {
  id: string;
  fnName: string;
  fileLine: string;
  depth: number;
  cpuPct: number;
  heapMb: number;
  lockWaitMs: number;
}

export interface ContinuousProfilerViewProps extends BaseProps<HTMLDivElement> {
  /** Call-tree frames and line-level hotspot rows. */
  frames?: ReadonlyArray<ProfilerHotspotFrame>;
  /** Initial profiling dimension ('cpu' | 'heap' | 'locks'). */
  defaultDimension?: ProfilerDimension;
  /** Header title. */
  title?: string;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('continuous-profiler-view');

const DEFAULT_FRAMES: ReadonlyArray<ProfilerHotspotFrame> = [
  { id: 'f-1', fnName: 'httpServer.handleRequest', fileLine: 'server.ts:84', depth: 0, cpuPct: 94, heapMb: 128, lockWaitMs: 42 },
  { id: 'f-2', fnName: 'checkout.serializePayload', fileLine: 'checkout/codec.ts:219', depth: 1, cpuPct: 58, heapMb: 74, lockWaitMs: 12 },
  { id: 'f-3', fnName: 'crypto.verifyHmacSignature', fileLine: 'security/hmac.ts:41', depth: 2, cpuPct: 34, heapMb: 18, lockWaitMs: 4 },
  { id: 'f-4', fnName: 'pgPool.acquireConnection', fileLine: 'db/pool.ts:112', depth: 1, cpuPct: 16, heapMb: 36, lockWaitMs: 28 },
];

function ContinuousProfilerViewInner({
  frames = DEFAULT_FRAMES,
  defaultDimension = 'cpu',
  title = 'Continuous Profiler',
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ContinuousProfilerViewProps) {
  const override = useComponentOverride('ContinuousProfilerView');
  const [dimension, setDimension] = useState<ProfilerDimension>(defaultDimension);

  const maxMetric = Math.max(
    1,
    ...frames.map((f) => (dimension === 'cpu' ? f.cpuPct : dimension === 'heap' ? f.heapMb : f.lockWaitMs))
  );

  const merged = mergeProps({
    themeTarget: themeProps('ContinuousProfilerView', { dimension }),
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
          <Flame className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Profiler dimension">
          {([
            { id: 'cpu', label: 'CPU Cycles' },
            { id: 'heap', label: 'Heap Memory' },
            { id: 'locks', label: 'Lock Contention' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={dimension === tab.id}
              onClick={() => setDimension(tab.id)}
              className="prism-chip px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer"
              style={dimension === tab.id ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {frames.map((frame) => {
          const rawVal = dimension === 'cpu' ? frame.cpuPct : dimension === 'heap' ? frame.heapMb : frame.lockWaitMs;
          const unit = dimension === 'cpu' ? '%' : dimension === 'heap' ? 'MB' : 'ms';
          const pct = clampNumber((rawVal / maxMetric) * 100, 6, 100);
          const barStyle = pct >= 75 ? STYLE_BG_ERROR : pct >= 45 ? STYLE_BG_WARNING : STYLE_BG_PRIMARY;

          return (
            <div
              key={frame.id}
              className="prism-well rounded-xl p-2.5 flex flex-col gap-1.5 border"
              style={{ ...STYLE_BORDER_DIVIDER, marginLeft: `${frame.depth * 14}px` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
                    {frame.fnName}
                  </span>
                  <span className="text-[11px]" style={STYLE_TEXT_SECONDARY}>
                    {frame.fileLine}
                  </span>
                </div>
                <span className="font-bold shrink-0" style={STYLE_TEXT_PRIMARY}>
                  {rawVal} {unit}
                </span>
              </div>
              <div className="w-full h-2 rounded-full prism-chip overflow-hidden">
                <div className="h-full rounded-full" style={{ ...barStyle, width: `${pct.toFixed(1)}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const ContinuousProfilerView = /*#__PURE__*/ memoWithDisplayName(
  ContinuousProfilerViewInner,
  'ContinuousProfilerView'
);
