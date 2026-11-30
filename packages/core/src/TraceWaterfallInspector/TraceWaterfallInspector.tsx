'use client';

import { useMemo, useState } from 'react';
import { GitCommitHorizontal } from 'lucide-react';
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
  STYLE_BG_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_BORDER_PRIMARY,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface InspectorTraceSpan {
  id: string;
  service: string;
  operation: string;
  startMs: number;
  durationMs: number;
  status: 'ok' | 'warn' | 'error';
  host: string;
  payload: string;
  logs: ReadonlyArray<string>;
  cpuPct: number;
  memPct: number;
}

type TraceWaterfallInspectorBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface TraceWaterfallInspectorProps extends TraceWaterfallInspectorBaseProps {
  /** Trace identifier shown in header. */
  traceId?: string;
  /** Spans rendered in the top waterfall and bottom detail drawer. */
  spans?: ReadonlyArray<InspectorTraceSpan>;
  /** Callback fired when a span is selected. */
  onSelectSpan?: (span: InspectorTraceSpan) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('trace-waterfall-inspector');

const DEFAULT_SPANS: ReadonlyArray<InspectorTraceSpan> = [
  {
    id: 'sp-1',
    service: 'api-gateway',
    operation: 'POST /api/v2/checkout',
    startMs: 0,
    durationMs: 318,
    status: 'ok',
    host: 'edge-us-east-01',
    payload: 'POST /api/v2/checkout HTTP/2 · 200 OK',
    logs: ['Request accepted · trace_id=tr-7821', 'Forwarded to checkout-svc'],
    cpuPct: 38,
    memPct: 52,
  },
  {
    id: 'sp-2',
    service: 'checkout-svc',
    operation: 'authorizePayment',
    startMs: 24,
    durationMs: 220,
    status: 'error',
    host: 'prod-us-east-03',
    payload: 'POST https://api.stripe.com/v1/charges · 504 Gateway Timeout',
    logs: ['Attempt 1 timed out at 120ms', 'Attempt 2 succeeded after fallback'],
    cpuPct: 84,
    memPct: 76,
  },
  {
    id: 'sp-3',
    service: 'orders-db',
    operation: 'INSERT INTO orders',
    startMs: 252,
    durationMs: 54,
    status: 'warn',
    host: 'db-primary-01',
    payload: 'INSERT INTO orders (id, total_cents) VALUES ($1, $2) RETURNING id',
    logs: ['Row lock wait: 19ms on index idx_orders_created_at'],
    cpuPct: 68,
    memPct: 71,
  },
];

function spanBarStyle(status: InspectorTraceSpan['status']) {
  if (status === 'error') return STYLE_BG_ERROR;
  if (status === 'warn') return STYLE_BG_WARNING;
  return STYLE_BG_PRIMARY;
}

type DrawerTab = 'metadata' | 'logs' | 'host' | 'payload';

function TraceWaterfallInspectorInner({
  traceId = 'tr-7821-9b0c',
  spans = DEFAULT_SPANS,
  onSelectSpan,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: TraceWaterfallInspectorProps) {
  const override = useComponentOverride('TraceWaterfallInspector');
  const [selectedId, setSelectedId] = useState<string>(spans[0]?.id ?? '');
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('metadata');

  const totalDuration = useMemo(
    () => Math.max(1, ...spans.map((s) => s.startMs + s.durationMs)),
    [spans]
  );

  const activeSpan = useMemo(
    () => spans.find((s) => s.id === selectedId) ?? spans[0] ?? null,
    [spans, selectedId]
  );

  const selectSpan = (span: InspectorTraceSpan) => {
    setSelectedId(span.id);
    onSelectSpan?.(span);
  };

  const merged = mergeProps({
    themeTarget: themeProps('TraceWaterfallInspector', { drawerTab }),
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
          <GitCommitHorizontal className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            Trace Waterfall Inspector
          </h3>
          <code className="prism-chip px-2 py-0.5 rounded text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
            {traceId}
          </code>
        </div>
        <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
          Total {totalDuration}ms · {spans.length} spans
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {spans.map((span) => {
          const leftPct = clampNumber((span.startMs / totalDuration) * 100, 0, 96);
          const widthPct = clampNumber((span.durationMs / totalDuration) * 100, 3, 100 - leftPct);
          const isSelected = activeSpan?.id === span.id;
          return (
            <button
              key={span.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => selectSpan(span)}
              className="w-full text-left prism-well rounded-xl px-3 py-2 flex flex-col sm:flex-row sm:items-center gap-2 border cursor-pointer"
              style={isSelected ? STYLE_BORDER_PRIMARY : STYLE_BORDER_DIVIDER}
            >
              <div className="sm:w-48 shrink-0 min-w-0">
                <div className="text-xs font-mono font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
                  {span.service}
                </div>
                <div className="text-[11px] font-mono truncate" style={STYLE_TEXT_SECONDARY}>
                  {span.operation}
                </div>
              </div>
              <div className="flex-1 h-4 rounded-md prism-chip relative overflow-hidden">
                <div
                  className="h-full rounded-md absolute top-0"
                  style={{
                    ...spanBarStyle(span.status),
                    left: `${leftPct.toFixed(1)}%`,
                    width: `${widthPct.toFixed(1)}%`,
                  }}
                />
              </div>
              <span className="text-xs font-mono shrink-0 w-16 text-right" style={STYLE_TEXT_PRIMARY}>
                {span.durationMs}ms
              </span>
            </button>
          );
        })}
      </div>

      {activeSpan ? (
        <div className="prism-well rounded-xl p-3 flex flex-col gap-3 border" style={STYLE_BORDER_DIVIDER}>
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Span details">
            {([
              { id: 'metadata', label: 'Metadata' },
              { id: 'logs', label: 'Logs' },
              { id: 'host', label: 'Host Metrics' },
              { id: 'payload', label: 'SQL / HTTP Payload' },
            ] as const).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={drawerTab === t.id}
                onClick={() => setDrawerTab(t.id)}
                className="prism-chip px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer"
                style={drawerTab === t.id ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
              >
                {t.label}
              </button>
            ))}
          </div>

          {drawerTab === 'metadata' ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
              <div><span style={STYLE_TEXT_SECONDARY}>Span:</span> <strong style={STYLE_TEXT_PRIMARY}>{activeSpan.id}</strong></div>
              <div><span style={STYLE_TEXT_SECONDARY}>Host:</span> <strong style={STYLE_TEXT_PRIMARY}>{activeSpan.host}</strong></div>
              <div><span style={STYLE_TEXT_SECONDARY}>Start:</span> <strong style={STYLE_TEXT_PRIMARY}>{activeSpan.startMs}ms</strong></div>
              <div><span style={STYLE_TEXT_SECONDARY}>Status:</span> <strong style={STYLE_TEXT_PRIMARY}>{activeSpan.status.toUpperCase()}</strong></div>
            </div>
          ) : null}

          {drawerTab === 'logs' ? (
            <ul className="flex flex-col gap-1 text-xs font-mono">
              {activeSpan.logs.map((line) => (
                <li key={`${activeSpan.id}-${line}`} style={STYLE_TEXT_PRIMARY}>
                  • {line}
                </li>
              ))}
            </ul>
          ) : null}

          {drawerTab === 'host' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="flex flex-col gap-1">
                <span style={STYLE_TEXT_SECONDARY}>Host CPU ({activeSpan.cpuPct}%)</span>
                <div className="h-2 rounded-full prism-chip overflow-hidden">
                  <div className="h-full" style={{ ...STYLE_BG_PRIMARY, width: `${clampNumber(activeSpan.cpuPct, 0, 100)}%` }} />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span style={STYLE_TEXT_SECONDARY}>Host Memory ({activeSpan.memPct}%)</span>
                <div className="h-2 rounded-full prism-chip overflow-hidden">
                  <div className="h-full" style={{ ...STYLE_BG_INFO, width: `${clampNumber(activeSpan.memPct, 0, 100)}%` }} />
                </div>
              </div>
            </div>
          ) : null}

          {drawerTab === 'payload' ? (
            <code className="text-xs font-mono break-all" style={STYLE_TEXT_PRIMARY}>
              {activeSpan.payload}
            </code>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export const TraceWaterfallInspector = /*#__PURE__*/ memoWithDisplayName(
  TraceWaterfallInspectorInner,
  'TraceWaterfallInspector'
);
