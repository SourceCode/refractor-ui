'use client';

import { useState } from 'react';
import { Braces, FileText, X } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_ERROR,
  STYLE_BORDER_DIVIDER,
  STYLE_BORDER_PRIMARY,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface LogContextEntry {
  id: string;
  timestamp: string;
  severity: string;
  service: string;
  host: string;
  message: string;
  attributes: ReadonlyArray<{ key: string; value: string }>;
}

export interface SurroundingLogLine {
  id: string;
  timestamp: string;
  message: string;
  isCurrent?: boolean;
}

export interface LogContextDrawerProps extends BaseProps<HTMLDivElement> {
  /** Active log record being inspected. */
  entry?: LogContextEntry;
  /** Surrounding log lines on the same host for the "View in Context" tab. */
  contextLines?: ReadonlyArray<SurroundingLogLine>;
  /** Optional close handler. */
  onClose?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('log-context-drawer');

const DEFAULT_ENTRY: LogContextEntry = {
  id: 'log-8941',
  timestamp: '2026-11-30T19:42:11.084Z',
  severity: 'ERROR',
  service: 'checkout-svc',
  host: 'prod-us-east-03',
  message: 'Stripe gateway timeout after 3000ms (retry=2)',
  attributes: [
    { key: 'http.method', value: 'POST' },
    { key: 'http.status_code', value: '504' },
    { key: 'trace_id', value: 'tr-9f4a-8c21' },
    { key: 'span_id', value: 'sp-4420-b1' },
    { key: 'region', value: 'us-east-1' },
  ],
};

const DEFAULT_CONTEXT: ReadonlyArray<SurroundingLogLine> = [
  { id: 'ctx-1', timestamp: '19:42:10.810', message: 'Starting payment authorization for order_id=ord_9201' },
  { id: 'ctx-2', timestamp: '19:42:10.950', message: 'Outbound POST https://api.stripe.com/v1/charges attempt=2' },
  { id: 'ctx-3', timestamp: '19:42:11.084', message: 'Stripe gateway timeout after 3000ms (retry=2)', isCurrent: true },
  { id: 'ctx-4', timestamp: '19:42:11.120', message: 'Circuit breaker opened for upstream stripe-gateway (cooldown 30s)' },
];

function LogContextDrawerInner({
  entry = DEFAULT_ENTRY,
  contextLines = DEFAULT_CONTEXT,
  onClose,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: LogContextDrawerProps) {
  const override = useComponentOverride('LogContextDrawer');
  const [tab, setTab] = useState<'attributes' | 'context'>('attributes');

  const merged = mergeProps({
    themeTarget: themeProps('LogContextDrawer', { tab }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase" style={STYLE_BADGE_ERROR}>
              {entry.severity}
            </span>
            <span className="font-mono font-semibold" style={STYLE_TEXT_PRIMARY}>
              {entry.service}
            </span>
            <span className="font-mono" style={STYLE_TEXT_SECONDARY}>
              {entry.host}
            </span>
          </div>
          <p className="text-xs font-mono break-words" style={STYLE_TEXT_PRIMARY}>
            {entry.message}
          </p>
        </div>
        {onClose ? (
          <button
            type="button"
            aria-label="Close log context drawer"
            onClick={onClose}
            className="prism-chip p-1.5 rounded-lg cursor-pointer shrink-0"
            style={STYLE_TEXT_SECONDARY}
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="flex items-center gap-1.5" role="tablist" aria-label="Log inspection views">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'attributes'}
          onClick={() => setTab('attributes')}
          className="prism-chip px-3 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          style={tab === 'attributes' ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
        >
          <Braces className="w-3.5 h-3.5" aria-hidden="true" />
          <span>JSON Attributes</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'context'}
          onClick={() => setTab('context')}
          className="prism-chip px-3 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          style={tab === 'context' ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>View in Context</span>
        </button>
      </div>

      {tab === 'attributes' ? (
        <dl className="prism-well rounded-xl p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
          {entry.attributes.map((attr) => (
            <div key={attr.key} className="flex flex-col gap-0.5 border-b pb-1.5" style={STYLE_BORDER_DIVIDER}>
              <dt style={STYLE_TEXT_SECONDARY}>{attr.key}</dt>
              <dd className="font-semibold" style={STYLE_TEXT_PRIMARY}>
                {attr.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <ol className="prism-well rounded-xl p-3 flex flex-col gap-1.5 text-xs font-mono">
          {contextLines.map((line) => (
            <li
              key={line.id}
              className="rounded-lg px-2.5 py-1.5 flex items-baseline gap-2 border"
              style={line.isCurrent ? STYLE_BORDER_PRIMARY : STYLE_BORDER_DIVIDER}
            >
              <span className="shrink-0 text-[11px]" style={STYLE_TEXT_SECONDARY}>
                {line.timestamp}
              </span>
              <span style={line.isCurrent ? STYLE_PRIMARY_MAIN : STYLE_TEXT_PRIMARY}>
                {line.message}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export const LogContextDrawer = /*#__PURE__*/ memoWithDisplayName(
  LogContextDrawerInner,
  'LogContextDrawer'
);
