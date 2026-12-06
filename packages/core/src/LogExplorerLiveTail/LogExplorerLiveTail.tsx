'use client';

import { useMemo, useState } from 'react';
import { Radio, Search, Terminal } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import {
  STYLE_BG_ERROR,
  STYLE_BG_INFO,
  STYLE_BG_PRIMARY,
  STYLE_BG_SUCCESS,
  STYLE_BG_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_ERROR_MAIN,
  STYLE_INFO_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type LogExplorerSeverity = 'info' | 'warn' | 'error' | 'debug';

export interface ExplorerLogRow {
  id: string;
  timestamp: string;
  severity: LogExplorerSeverity;
  service: string;
  host: string;
  message: string;
}

type LogExplorerLiveTailBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface LogExplorerLiveTailProps extends LogExplorerLiveTailBaseProps {
  /** Log records rendered in the searchable table. */
  logs?: ReadonlyArray<ExplorerLogRow>;
  /** Histogram bucket counts across the top of the explorer. */
  volumeBuckets?: ReadonlyArray<number>;
  /** Initial live tailing toggle state. */
  defaultLiveTail?: boolean;
  /** Callback fired when a log row is selected. */
  onSelectLog?: (log: ExplorerLogRow) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('log-explorer-live-tail');

const DEFAULT_LOGS: ReadonlyArray<ExplorerLogRow> = [
  { id: 'l-1', timestamp: '19:42:11.084', severity: 'error', service: 'checkout-svc', host: 'prod-us-east-03', message: 'Stripe gateway timeout after 3000ms (retry=2)' },
  { id: 'l-2', timestamp: '19:42:10.712', severity: 'warn', service: 'payments-svc', host: 'prod-us-east-02', message: 'Connection pool utilization reached 86%' },
  { id: 'l-3', timestamp: '19:42:09.901', severity: 'info', service: 'api-gateway', host: 'edge-us-west-01', message: 'POST /api/v2/checkout 200 OK (142ms)' },
  { id: 'l-4', timestamp: '19:42:08.550', severity: 'debug', service: 'auth-svc', host: 'prod-us-west-01', message: 'JWT session verified via redis-cache hit' },
  { id: 'l-5', timestamp: '19:42:07.119', severity: 'error', service: 'orders-db', host: 'db-primary-01', message: 'Deadlock detected on table order_items' },
];

const DEFAULT_BUCKETS: ReadonlyArray<number> = [14, 22, 18, 35, 48, 29, 64, 52, 41, 78, 61, 44];

function severityBg(sev: LogExplorerSeverity) {
  if (sev === 'error') return STYLE_BG_ERROR;
  if (sev === 'warn') return STYLE_BG_WARNING;
  if (sev === 'debug') return STYLE_BG_INFO;
  return STYLE_BG_PRIMARY;
}

function severityText(sev: LogExplorerSeverity) {
  if (sev === 'error') return STYLE_ERROR_MAIN;
  if (sev === 'warn') return STYLE_WARNING_MAIN;
  if (sev === 'debug') return STYLE_INFO_MAIN;
  return STYLE_PRIMARY_MAIN;
}

function LogExplorerLiveTailInner({
  logs = DEFAULT_LOGS,
  volumeBuckets = DEFAULT_BUCKETS,
  defaultLiveTail = true,
  onSelectLog,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: LogExplorerLiveTailProps) {
  const override = useComponentOverride('LogExplorerLiveTail');
  const [query, setQuery] = useState<string>('');
  const [severityFilter, setSeverityFilter] = useState<LogExplorerSeverity | 'all'>('all');
  const [liveTail, setLiveTail] = useState<boolean>(defaultLiveTail);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return logs.filter((row) => {
      if (severityFilter !== 'all' && row.severity !== severityFilter) return false;
      if (!q) return true;
      return (
        row.message.toLowerCase().includes(q) ||
        row.service.toLowerCase().includes(q) ||
        row.host.toLowerCase().includes(q)
      );
    });
  }, [logs, query, severityFilter]);

  const maxBucket = Math.max(1, ...volumeBuckets);

  const merged = mergeProps({
    themeTarget: themeProps('LogExplorerLiveTail', { liveTail, severityFilter }),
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
          <Terminal className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            Log Explorer
          </h3>
          <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
            ({filtered.length} events)
          </span>
        </div>

        <button
          type="button"
          aria-pressed={liveTail}
          onClick={() => setLiveTail((prev) => !prev)}
          className="prism-chip px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          style={liveTail ? STYLE_SUCCESS_MAIN : STYLE_TEXT_SECONDARY}
        >
          <span
            className={cx('w-2 h-2 rounded-full', liveTail && 'animate-pulse')}
            style={liveTail ? STYLE_BG_SUCCESS : STYLE_BORDER_DIVIDER}
            aria-hidden="true"
          />
          <Radio className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{liveTail ? 'Tailing Live' : 'Paused'}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2" style={STYLE_TEXT_SECONDARY} aria-hidden="true" />
          <input
            type="text"
            aria-label="Search logs"
            placeholder="Filter by message, service, or host..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="prism-input w-full rounded-xl pl-8 pr-3 py-1.5 text-xs font-mono border"
            style={STYLE_BORDER_DIVIDER}
          />
        </div>
        <div className="flex items-center gap-1">
          {(['all', 'error', 'warn', 'info', 'debug'] as const).map((sev) => (
            <button
              key={sev}
              type="button"
              aria-pressed={severityFilter === sev}
              onClick={() => setSeverityFilter(sev)}
              className="prism-chip px-2 py-1 rounded-lg text-[11px] font-mono uppercase cursor-pointer"
              style={severityFilter === sev ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      <div role="img" className="prism-well rounded-xl px-3 py-2 flex items-end gap-1 h-12" aria-label="Log volume histogram">
        {volumeBuckets.map((count, idx) => {
          const heightPct = clampNumber((count / maxBucket) * 100, 8, 100);
          return (
            <div
              key={`bucket-${String(idx)}-${String(count)}`}
              className="flex-1 rounded-t-sm"
              style={{ ...STYLE_BG_PRIMARY, height: `${heightPct.toFixed(0)}%`, opacity: 0.75 }}
              aria-hidden="true"
            />
          );
        })}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs font-mono">
          <thead>
            <tr className="border-b" style={STYLE_BORDER_DIVIDER}>
              <th className="py-2 pr-2 font-semibold" style={STYLE_TEXT_SECONDARY}>Time</th>
              <th className="py-2 px-2 font-semibold" style={STYLE_TEXT_SECONDARY}>Level</th>
              <th className="py-2 px-2 font-semibold" style={STYLE_TEXT_SECONDARY}>Service</th>
              <th className="py-2 px-2 font-semibold" style={STYLE_TEXT_SECONDARY}>Host</th>
              <th className="py-2 pl-2 font-semibold" style={STYLE_TEXT_SECONDARY}>Message</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-5 text-center" style={STYLE_TEXT_SECONDARY}>
                  No log lines match the active filter.
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onSelectLog?.(row)}
                  className="border-b cursor-pointer hover:opacity-90"
                  style={STYLE_BORDER_DIVIDER}
                >
                  <td className="py-2 pr-2 whitespace-nowrap" style={STYLE_TEXT_SECONDARY}>
                    <span className="inline-block w-1.5 h-3 rounded-full mr-2 align-middle" style={severityBg(row.severity)} />
                    {row.timestamp}
                  </td>
                  <td className="py-2 px-2 uppercase font-bold whitespace-nowrap" style={severityText(row.severity)}>
                    {row.severity}
                  </td>
                  <td className="py-2 px-2 whitespace-nowrap" style={STYLE_TEXT_PRIMARY}>
                    {row.service}
                  </td>
                  <td className="py-2 px-2 whitespace-nowrap" style={STYLE_TEXT_SECONDARY}>
                    {row.host}
                  </td>
                  <td className="py-2 pl-2 max-w-[320px] truncate" style={STYLE_TEXT_PRIMARY}>
                    {row.message}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const LogExplorerLiveTail = /*#__PURE__*/ memoWithDisplayName(
  LogExplorerLiveTailInner,
  'LogExplorerLiveTail'
);
