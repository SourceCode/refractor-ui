'use client';

import { Layers } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_ERROR,
  STYLE_BADGE_INFO,
  STYLE_BADGE_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface LogPatternCluster {
  id: string;
  template: string;
  count: number;
  severity: 'error' | 'warn' | 'info';
  service: string;
  trend: ReadonlyArray<number>;
}

type LogPatternClustererBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface LogPatternClustererProps extends LogPatternClustererBaseProps {
  /** Deduplicated log template clusters. */
  clusters?: ReadonlyArray<LogPatternCluster>;
  /** Header title. */
  title?: string;
  /** Callback fired when a cluster row is selected. */
  onSelectCluster?: (cluster: LogPatternCluster) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('log-pattern-clusterer');

const DEFAULT_CLUSTERS: ReadonlyArray<LogPatternCluster> = [
  { id: 'c-1', template: 'Upstream timeout contacting <HOST> after <MS>ms', count: 1842, severity: 'error', service: 'checkout-svc', trend: [12, 18, 15, 29, 44, 62, 58] },
  { id: 'c-2', template: 'Connection pool <POOL> saturation exceeded <PCT>%', count: 694, severity: 'warn', service: 'payments-svc', trend: [10, 14, 19, 22, 20, 26, 31] },
  { id: 'c-3', template: 'Token cache refreshed for tenant <TENANT_ID>', count: 4210, severity: 'info', service: 'auth-svc', trend: [40, 42, 38, 45, 41, 44, 43] },
];

function buildSparklinePoints(values: ReadonlyArray<number>): string {
  if (values.length === 0) return '0,20 80,20';
  const max = Math.max(1, ...values);
  const min = Math.min(...values);
  const span = Math.max(1, max - min);
  const step = values.length > 1 ? 80 / (values.length - 1) : 80;
  return values
    .map((v, idx) => {
      const x = idx * step;
      const y = 20 - ((v - min) / span) * 16;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function LogPatternClustererInner({
  clusters = DEFAULT_CLUSTERS,
  title = 'Log Pattern Clusters',
  onSelectCluster,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: LogPatternClustererProps) {
  const override = useComponentOverride('LogPatternClusterer');

  const merged = mergeProps({
    themeTarget: themeProps('LogPatternClusterer', { count: clusters.length }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
          {clusters.length} patterns
        </span>
      </div>

      {clusters.length === 0 ? (
        <div role="status" className="prism-well rounded-xl p-5 text-center text-xs" style={STYLE_TEXT_SECONDARY}>
          No deduplicated log patterns detected.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {clusters.map((cluster) => {
            const badgeStyle =
              cluster.severity === 'error'
                ? STYLE_BADGE_ERROR
                : cluster.severity === 'warn'
                  ? STYLE_BADGE_WARNING
                  : STYLE_BADGE_INFO;
            const strokeVar =
              cluster.severity === 'error'
                ? 'var(--prism-error-main)'
                : cluster.severity === 'warn'
                  ? 'var(--prism-warning-main)'
                  : 'var(--prism-primary-main)';
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => onSelectCluster?.(cluster)}
                className="w-full text-left prism-well rounded-xl p-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 border cursor-pointer"
                style={STYLE_BORDER_DIVIDER}
              >
                <div className="min-w-0 flex-1 flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase" style={badgeStyle}>
                      {cluster.severity}
                    </span>
                    <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
                      {cluster.service}
                    </span>
                    <span className="text-xs font-mono font-semibold" style={STYLE_TEXT_PRIMARY}>
                      {cluster.count.toLocaleString()} hits
                    </span>
                  </div>
                  <code className="text-xs font-mono truncate" style={STYLE_TEXT_PRIMARY}>
                    {cluster.template}
                  </code>
                </div>
                <svg
                  role="img"
                  aria-label={`${cluster.service} pattern trend sparkline`}
                  viewBox="0 0 84 24"
                  className="w-20 h-6 shrink-0 prism-contain-box"
                >
                  <polyline
                    fill="none"
                    stroke={strokeVar}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={buildSparklinePoints(cluster.trend)}
                  />
                </svg>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export const LogPatternClusterer = /*#__PURE__*/ memoWithDisplayName(
  LogPatternClustererInner,
  'LogPatternClusterer'
);
