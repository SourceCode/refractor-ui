'use client';

import { Activity, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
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
  STYLE_ERROR_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface ServiceRedMetricsCardProps extends BaseProps<HTMLDivElement> {
  /** Microservice name. */
  serviceName?: string;
  /** Deployment environment badge. */
  environment?: string;
  /** Requests per second. */
  requestRateRps?: number;
  /** Error rate percentage (0..100). */
  errorRatePct?: number;
  /** P50 median latency in ms. */
  p50Ms?: number;
  /** P95 latency in ms. */
  p95Ms?: number;
  /** P99 latency in ms. */
  p99Ms?: number;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('service-red-metrics-card');

function ServiceRedMetricsCardInner({
  serviceName = 'checkout-svc',
  environment = 'prod',
  requestRateRps = 2840,
  errorRatePct = 0.42,
  p50Ms = 34,
  p95Ms = 148,
  p99Ms = 312,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ServiceRedMetricsCardProps) {
  const override = useComponentOverride('ServiceRedMetricsCard');
  const health = errorRatePct >= 2 ? 'critical' : errorRatePct >= 0.5 ? 'degraded' : 'healthy';

  const badgeStyle =
    health === 'critical'
      ? STYLE_BADGE_ERROR
      : health === 'degraded'
        ? STYLE_BADGE_WARNING
        : STYLE_BADGE_SUCCESS;

  const merged = mergeProps({
    themeTarget: themeProps('ServiceRedMetricsCard', { health }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-4'),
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
          <Activity className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-bold font-mono" style={STYLE_TEXT_PRIMARY}>
            {serviceName}
          </h3>
          <span className="prism-chip px-2 py-0.5 rounded-lg text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
            env:{environment}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold uppercase inline-flex items-center gap-1" style={badgeStyle}>
          {health === 'healthy' ? (
            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          ) : (
            <AlertTriangle className="w-3 h-3" aria-hidden="true" />
          )}
          {health}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="prism-well rounded-xl p-3 border" style={STYLE_BORDER_DIVIDER}>
          <div className="text-[11px] uppercase tracking-wider font-semibold" style={STYLE_TEXT_SECONDARY}>
            Rate (Requests)
          </div>
          <div className="text-xl font-bold font-mono mt-1" style={STYLE_TEXT_PRIMARY}>
            {requestRateRps.toLocaleString()} <span className="text-xs font-normal" style={STYLE_TEXT_SECONDARY}>req/s</span>
          </div>
        </div>

        <div className="prism-well rounded-xl p-3 border" style={STYLE_BORDER_DIVIDER}>
          <div className="text-[11px] uppercase tracking-wider font-semibold" style={STYLE_TEXT_SECONDARY}>
            Errors
          </div>
          <div
            className="text-xl font-bold font-mono mt-1"
            style={
              errorRatePct >= 2
                ? STYLE_ERROR_MAIN
                : errorRatePct >= 0.5
                  ? STYLE_WARNING_MAIN
                  : STYLE_SUCCESS_MAIN
            }
          >
            {errorRatePct.toFixed(2)}%
          </div>
        </div>

        <div className="prism-well rounded-xl p-3 border" style={STYLE_BORDER_DIVIDER}>
          <div className="text-[11px] uppercase tracking-wider font-semibold flex items-center gap-1" style={STYLE_TEXT_SECONDARY}>
            <Clock className="w-3 h-3" aria-hidden="true" />
            Duration (p50 / p95 / p99)
          </div>
          <div className="text-sm font-bold font-mono mt-1.5 flex items-center gap-2" style={STYLE_TEXT_PRIMARY}>
            <span>{p50Ms}ms</span>
            <span style={STYLE_TEXT_SECONDARY}>/</span>
            <span>{p95Ms}ms</span>
            <span style={STYLE_TEXT_SECONDARY}>/</span>
            <span style={p99Ms >= 300 ? STYLE_WARNING_MAIN : STYLE_TEXT_PRIMARY}>{p99Ms}ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export const ServiceRedMetricsCard = /*#__PURE__*/ memoWithDisplayName(
  ServiceRedMetricsCardInner,
  'ServiceRedMetricsCard'
);
