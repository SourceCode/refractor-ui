'use client';

import { useState } from 'react';
import { Bell, BellOff, ShieldAlert } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_ERROR,
  STYLE_BADGE_INFO,
  STYLE_BADGE_SUCCESS,
  STYLE_BADGE_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type MonitorStatus = 'ok' | 'warn' | 'alert' | 'no-data';

export interface MonitorMatrixItem {
  id: string;
  name: string;
  scope: string;
  status: MonitorStatus;
  muted?: boolean;
}

export interface MonitorStatusMatrixProps extends BaseProps<HTMLDivElement> {
  /** Monitors rendered in the status matrix. */
  monitors?: ReadonlyArray<MonitorMatrixItem>;
  /** Initial global downtime maintenance toggle state. */
  defaultDowntime?: boolean;
  /** Callback fired when a monitor mute state toggles. */
  onToggleMute?: (monitorId: string, muted: boolean) => void;
  /** Callback fired when global downtime toggle changes. */
  onToggleDowntime?: (active: boolean) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('monitor-status-matrix');

const DEFAULT_MONITORS: ReadonlyArray<MonitorMatrixItem> = [
  { id: 'mon-1', name: 'Checkout 5xx Rate', scope: 'env:prod', status: 'alert' },
  { id: 'mon-2', name: 'Stripe Latency P99', scope: 'service:payments', status: 'warn' },
  { id: 'mon-3', name: 'Postgres Replication Lag', scope: 'db:primary', status: 'ok' },
  { id: 'mon-4', name: 'EU-West Canary Heartbeat', scope: 'region:eu-west-1', status: 'no-data' },
];

function statusBadgeStyle(status: MonitorStatus) {
  if (status === 'alert') return STYLE_BADGE_ERROR;
  if (status === 'warn') return STYLE_BADGE_WARNING;
  if (status === 'ok') return STYLE_BADGE_SUCCESS;
  return STYLE_BADGE_INFO;
}

function MonitorStatusMatrixInner({
  monitors = DEFAULT_MONITORS,
  defaultDowntime = false,
  onToggleMute,
  onToggleDowntime,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: MonitorStatusMatrixProps) {
  const override = useComponentOverride('MonitorStatusMatrix');
  const [downtime, setDowntime] = useState<boolean>(defaultDowntime);
  const [mutedIds, setMutedIds] = useState<ReadonlySet<string>>(() => {
    const initial = new Set<string>();
    for (const m of monitors) {
      if (m.muted) initial.add(m.id);
    }
    return initial;
  });

  const counts = {
    ok: monitors.filter((m) => m.status === 'ok').length,
    warn: monitors.filter((m) => m.status === 'warn').length,
    alert: monitors.filter((m) => m.status === 'alert').length,
    noData: monitors.filter((m) => m.status === 'no-data').length,
  };

  const toggleMute = (id: string) => {
    const nextMuted = !mutedIds.has(id);
    setMutedIds((prev) => {
      const next = new Set(prev);
      if (nextMuted) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
    onToggleMute?.(id, nextMuted);
  };

  const toggleDowntime = () => {
    const next = !downtime;
    setDowntime(next);
    onToggleDowntime?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('MonitorStatusMatrix', { downtime }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5'),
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
          <ShieldAlert className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            Monitor Status Matrix
          </h3>
        </div>
        <button
          type="button"
          aria-pressed={downtime}
          onClick={toggleDowntime}
          className="prism-chip px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer"
          style={downtime ? STYLE_BADGE_WARNING : STYLE_TEXT_SECONDARY}
        >
          {downtime ? 'Downtime Active' : 'Schedule Downtime'}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono text-xs">
        <div className="prism-well rounded-xl p-2 border" style={STYLE_BORDER_DIVIDER}>
          <div className="font-bold text-base" style={STYLE_TEXT_PRIMARY}>{counts.ok}</div>
          <div style={STYLE_TEXT_SECONDARY}>OK</div>
        </div>
        <div className="prism-well rounded-xl p-2 border" style={STYLE_BORDER_DIVIDER}>
          <div className="font-bold text-base" style={STYLE_TEXT_PRIMARY}>{counts.warn}</div>
          <div style={STYLE_TEXT_SECONDARY}>Warn</div>
        </div>
        <div className="prism-well rounded-xl p-2 border" style={STYLE_BORDER_DIVIDER}>
          <div className="font-bold text-base" style={STYLE_TEXT_PRIMARY}>{counts.alert}</div>
          <div style={STYLE_TEXT_SECONDARY}>Alert</div>
        </div>
        <div className="prism-well rounded-xl p-2 border" style={STYLE_BORDER_DIVIDER}>
          <div className="font-bold text-base" style={STYLE_TEXT_PRIMARY}>{counts.noData}</div>
          <div style={STYLE_TEXT_SECONDARY}>No Data</div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {monitors.map((mon) => {
          const isMuted = mutedIds.has(mon.id);
          return (
            <div
              key={mon.id}
              className="prism-well rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 border"
              style={STYLE_BORDER_DIVIDER}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase shrink-0" style={statusBadgeStyle(mon.status)}>
                  {mon.status}
                </span>
                <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
                  {mon.name}
                </span>
                <span className="text-[11px] font-mono hidden sm:inline" style={STYLE_TEXT_SECONDARY}>
                  {mon.scope}
                </span>
              </div>
              <button
                type="button"
                aria-pressed={isMuted}
                aria-label={`${isMuted ? 'Unmute' : 'Mute'} ${mon.name}`}
                onClick={() => toggleMute(mon.id)}
                className="prism-chip px-2 py-1 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer"
                style={isMuted ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
              >
                {isMuted ? <BellOff className="w-3.5 h-3.5" aria-hidden="true" /> : <Bell className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{isMuted ? 'Muted' : 'Mute'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const MonitorStatusMatrix = /*#__PURE__*/ memoWithDisplayName(
  MonitorStatusMatrixInner,
  'MonitorStatusMatrix'
);
