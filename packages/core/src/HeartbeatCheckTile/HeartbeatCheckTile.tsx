'use client';

import { HeartPulse } from 'lucide-react';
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

export interface HeartbeatProbeItem {
  id: string;
  name: string;
  kind: 'ping' | 'ssl' | 'http';
  status: 'pass' | 'warning' | 'fail';
  detail: string;
}

export interface HeartbeatCheckTileProps extends BaseProps<HTMLDivElement> {
  /** Synthetic ping, SSL, and health probe entries. */
  probes?: ReadonlyArray<HeartbeatProbeItem>;
  /** Tile title. */
  title?: string;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('heartbeat-check-tile');

const DEFAULT_PROBES: ReadonlyArray<HeartbeatProbeItem> = [
  { id: 'p-1', name: 'api.refractor.dev HTTPS', kind: 'http', status: 'pass', detail: '200 OK · 41ms' },
  { id: 'p-2', name: 'TLS Cert (*.refractor.dev)', kind: 'ssl', status: 'warning', detail: 'Expires in 11d' },
  { id: 'p-3', name: 'eu-central-1 Edge Ping', kind: 'ping', status: 'pass', detail: '18ms RTT' },
  { id: 'p-4', name: 'payments-webhook Health', kind: 'http', status: 'fail', detail: '503 Service Unavailable' },
];

function HeartbeatCheckTileInner({
  probes = DEFAULT_PROBES,
  title = 'Synthetic Heartbeat Checks',
  className,
  style,
  xstyle,
  ref,
  ...rest
}: HeartbeatCheckTileProps) {
  const override = useComponentOverride('HeartbeatCheckTile');
  const passCount = probes.filter((p) => p.status === 'pass').length;
  const warnCount = probes.filter((p) => p.status === 'warning').length;
  const failCount = probes.filter((p) => p.status === 'fail').length;

  const merged = mergeProps({
    themeTarget: themeProps('HeartbeatCheckTile', { failing: failCount > 0 }),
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
          <HeartPulse className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono font-bold">
          <span style={STYLE_SUCCESS_MAIN}>{passCount} PASS</span>
          <span style={STYLE_WARNING_MAIN}>{warnCount} WARN</span>
          <span style={STYLE_ERROR_MAIN}>{failCount} FAIL</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {probes.map((probe) => (
          <div
            key={probe.id}
            className="prism-well rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs border"
            style={STYLE_BORDER_DIVIDER}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase shrink-0"
                style={
                  probe.status === 'fail'
                    ? STYLE_BADGE_ERROR
                    : probe.status === 'warning'
                      ? STYLE_BADGE_WARNING
                      : STYLE_BADGE_SUCCESS
                }
              >
                {probe.status}
              </span>
              <span className="font-medium truncate" style={STYLE_TEXT_PRIMARY}>
                {probe.name}
              </span>
              <span className="prism-chip px-1.5 py-0.5 rounded text-[10px] font-mono uppercase" style={STYLE_TEXT_SECONDARY}>
                {probe.kind}
              </span>
            </div>
            <span className="font-mono text-[11px]" style={STYLE_TEXT_SECONDARY}>
              {probe.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const HeartbeatCheckTile = /*#__PURE__*/ memoWithDisplayName(
  HeartbeatCheckTileInner,
  'HeartbeatCheckTile'
);
