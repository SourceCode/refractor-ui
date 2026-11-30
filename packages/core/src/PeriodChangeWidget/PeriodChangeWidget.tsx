'use client';

import { ArrowDownRight, ArrowUpRight, GitCompareArrows } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import {
  STYLE_BG_ERROR,
  STYLE_BG_SUCCESS,
  STYLE_BORDER_DIVIDER,
  STYLE_ERROR_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface PeriodChangeMetric {
  id: string;
  label: string;
  current: number;
  previous: number;
  unit?: string;
  /** When true, a decrease is considered positive (e.g. latency, error rate). */
  lowerIsBetter?: boolean;
}

export interface PeriodChangeWidgetProps extends BaseProps<HTMLDivElement> {
  /** Metrics comparing current window vs prior window. */
  metrics?: ReadonlyArray<PeriodChangeMetric>;
  /** Widget title. */
  title?: string;
  /** Comparison window label. */
  windowLabel?: string;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('period-change-widget');

const DEFAULT_METRICS: ReadonlyArray<PeriodChangeMetric> = [
  { id: 'm-1', label: 'Request Throughput', current: 14820, previous: 12910, unit: 'req/s', lowerIsBetter: false },
  { id: 'm-2', label: 'P95 API Latency', current: 142, previous: 168, unit: 'ms', lowerIsBetter: true },
  { id: 'm-3', label: '5xx Error Rate', current: 0.84, previous: 0.42, unit: '%', lowerIsBetter: true },
  { id: 'm-4', label: 'Cache Hit Ratio', current: 96.4, previous: 94.1, unit: '%', lowerIsBetter: false },
];

function PeriodChangeWidgetInner({
  metrics = DEFAULT_METRICS,
  title = 'Period-over-Period Delta',
  windowLabel = 'vs prior 24h',
  className,
  style,
  xstyle,
  ref,
  ...rest
}: PeriodChangeWidgetProps) {
  const override = useComponentOverride('PeriodChangeWidget');

  const merged = mergeProps({
    themeTarget: themeProps('PeriodChangeWidget', { count: metrics.length }),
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
          <GitCompareArrows className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <span className="prism-chip px-2 py-0.5 rounded-lg text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {windowLabel}
        </span>
      </div>

      {metrics.length === 0 ? (
        <div role="status" className="prism-well rounded-xl p-5 text-center text-xs" style={STYLE_TEXT_SECONDARY}>
          No comparative period metrics available.
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {metrics.map((m) => {
            const absDelta = m.current - m.previous;
            const pctDelta = m.previous !== 0 ? (absDelta / Math.abs(m.previous)) * 100 : 0;
            const isIncrease = absDelta >= 0;
            const isGood = m.lowerIsBetter ? absDelta <= 0 : absDelta >= 0;
            const barWidth = clampNumber(Math.abs(pctDelta), 4, 100);
            const sign = absDelta >= 0 ? '+' : '';
            return (
              <div
                key={m.id}
                className="prism-well rounded-xl p-3 flex flex-col gap-2 border"
                style={STYLE_BORDER_DIVIDER}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium" style={STYLE_TEXT_PRIMARY}>
                    {m.label}
                  </span>
                  <div className="flex items-center gap-2 font-mono">
                    <span style={STYLE_TEXT_PRIMARY}>
                      {m.current}
                      {m.unit ? ` ${m.unit}` : ''}
                    </span>
                    <span
                      className="inline-flex items-center gap-0.5 font-semibold"
                      style={isGood ? STYLE_SUCCESS_MAIN : STYLE_ERROR_MAIN}
                    >
                      {isIncrease ? (
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {sign}
                      {pctDelta.toFixed(1)}% ({sign}
                      {Number(absDelta.toFixed(2))}
                      {m.unit ? ` ${m.unit}` : ''})
                    </span>
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full overflow-hidden prism-chip">
                  <div
                    className="h-full rounded-full"
                    style={{
                      ...(isGood ? STYLE_BG_SUCCESS : STYLE_BG_ERROR),
                      width: `${barWidth.toFixed(1)}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export const PeriodChangeWidget = /*#__PURE__*/ memoWithDisplayName(
  PeriodChangeWidgetInner,
  'PeriodChangeWidget'
);
