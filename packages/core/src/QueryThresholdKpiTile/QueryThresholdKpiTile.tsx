'use client';

import { Activity, AlertOctagon, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_ERROR,
  STYLE_BADGE_SUCCESS,
  STYLE_BADGE_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_BORDER_ERROR,
  STYLE_BORDER_WARNING,
  STYLE_ERROR_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type ThresholdStatus = 'ok' | 'warning' | 'critical';

export interface QueryThresholdKpiTileProps extends BaseProps<HTMLDivElement> {
  /** Metric label shown above the headline value. */
  label?: string;
  /** Numeric query value evaluated against thresholds. */
  value?: number;
  /** Unit suffix (e.g. 'ms', '%', 'req/s'). */
  unit?: string;
  /** Warning threshold value. */
  warningThreshold?: number;
  /** Critical threshold value. */
  criticalThreshold?: number;
  /** Comparison direction ('above' triggers warning/critical when value >= threshold; 'below' when <=). */
  direction?: 'above' | 'below';
  /** Optional PromQL / metric query preview. */
  query?: string;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('query-threshold-kpi-tile');

function evaluateThreshold(
  value: number,
  warning: number,
  critical: number,
  direction: 'above' | 'below'
): ThresholdStatus {
  if (direction === 'below') {
    if (value <= critical) return 'critical';
    if (value <= warning) return 'warning';
    return 'ok';
  }
  if (value >= critical) return 'critical';
  if (value >= warning) return 'warning';
  return 'ok';
}

function QueryThresholdKpiTileInner({
  label = 'Checkout API P99 Latency',
  value = 248,
  unit = 'ms',
  warningThreshold = 200,
  criticalThreshold = 400,
  direction = 'above',
  query = 'p99:trace.http.request.duration{service:checkout}',
  className,
  style,
  xstyle,
  ref,
  ...rest
}: QueryThresholdKpiTileProps) {
  const override = useComponentOverride('QueryThresholdKpiTile');
  const status = evaluateThreshold(value, warningThreshold, criticalThreshold, direction);

  const statusBorder =
    status === 'critical'
      ? STYLE_BORDER_ERROR
      : status === 'warning'
        ? STYLE_BORDER_WARNING
        : STYLE_BORDER_DIVIDER;

  const statusText =
    status === 'critical'
      ? STYLE_ERROR_MAIN
      : status === 'warning'
        ? STYLE_WARNING_MAIN
        : STYLE_SUCCESS_MAIN;

  const statusBadge =
    status === 'critical'
      ? STYLE_BADGE_ERROR
      : status === 'warning'
        ? STYLE_BADGE_WARNING
        : STYLE_BADGE_SUCCESS;

  const merged = mergeProps({
    themeTarget: themeProps('QueryThresholdKpiTile', { status }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3 border'),
    overrideClassName: override?.className,
    userClassName: className,
    baseStyle: statusBorder,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Activity className="w-4 h-4" style={statusText} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            {label}
          </span>
        </div>
        <span
          className="px-2 py-0.5 rounded-full text-[11px] font-bold uppercase inline-flex items-center gap-1"
          style={statusBadge}
        >
          {status === 'critical' ? (
            <AlertOctagon className="w-3 h-3" aria-hidden="true" />
          ) : status === 'warning' ? (
            <AlertTriangle className="w-3 h-3" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          )}
          {status}
        </span>
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="text-3xl sm:text-4xl font-bold font-mono tracking-tight" style={statusText}>
          {value}
        </span>
        <span className="text-sm font-medium" style={STYLE_TEXT_SECONDARY}>
          {unit}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
        <span style={STYLE_TEXT_SECONDARY}>
          Warn {direction === 'above' ? '>=' : '<='} <strong style={STYLE_TEXT_PRIMARY}>{warningThreshold}{unit}</strong>
        </span>
        <span style={STYLE_TEXT_SECONDARY}>
          Crit {direction === 'above' ? '>=' : '<='} <strong style={STYLE_TEXT_PRIMARY}>{criticalThreshold}{unit}</strong>
        </span>
      </div>

      {query ? (
        <code className="prism-well rounded-lg px-2.5 py-1.5 text-[11px] font-mono truncate" style={STYLE_TEXT_SECONDARY}>
          {query}
        </code>
      ) : null}
    </div>
  );
}

export const QueryThresholdKpiTile = /*#__PURE__*/ memoWithDisplayName(
  QueryThresholdKpiTileInner,
  'QueryThresholdKpiTile'
);
