'use client';

import { Pin, Siren, UserCheck } from 'lucide-react';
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
  STYLE_ERROR_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type IncidentSeverity = 'SEV-1' | 'SEV-2' | 'SEV-3';

export interface ResponderRole {
  role: string;
  name: string;
}

export interface IncidentTimelineEntry {
  id: string;
  timestamp: string;
  author: string;
  note: string;
}

export interface IncidentResponderRailProps extends BaseProps<HTMLDivElement> {
  /** Incident identifier (e.g. 'INC-4821'). */
  incidentId?: string;
  /** Incident headline. */
  title?: string;
  /** Severity badge ('SEV-1' | 'SEV-2' | 'SEV-3'). */
  severity?: IncidentSeverity;
  /** Assigned war-room responder roles. */
  responders?: ReadonlyArray<ResponderRole>;
  /** Pinned metric/log snapshots attached to the war room. */
  pinnedSnapshots?: ReadonlyArray<string>;
  /** Chronological incident activity log. */
  timeline?: ReadonlyArray<IncidentTimelineEntry>;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('incident-responder-rail');

const DEFAULT_RESPONDERS: ReadonlyArray<ResponderRole> = [
  { role: 'Incident Commander', name: 'Elena Vance' },
  { role: 'Comms Lead', name: 'Marcus Lin' },
  { role: 'Payments SRE', name: 'Priya Nair' },
];

const DEFAULT_SNAPSHOTS: ReadonlyArray<string> = [
  'Checkout P99 Spike (3.1s @ 19:38 UTC)',
  'Stripe 504 Timeout Cluster (1,420 hits)',
];

const DEFAULT_TIMELINE: ReadonlyArray<IncidentTimelineEntry> = [
  { id: 't-1', timestamp: '19:41 UTC', author: 'Priya Nair', note: 'Enabled secondary Stripe failover pool in us-east-1.' },
  { id: 't-2', timestamp: '19:37 UTC', author: 'Elena Vance', note: 'Declared SEV-1 and opened customer statuspage notice.' },
  { id: 't-3', timestamp: '19:35 UTC', author: 'Alertmanager', note: 'Triggered Checkout 5xx Rate > 5% alert.' },
];

function IncidentResponderRailInner({
  incidentId = 'INC-4821',
  title = 'Elevated Checkout 504 Timeouts in us-east-1',
  severity = 'SEV-1',
  responders = DEFAULT_RESPONDERS,
  pinnedSnapshots = DEFAULT_SNAPSHOTS,
  timeline = DEFAULT_TIMELINE,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: IncidentResponderRailProps) {
  const override = useComponentOverride('IncidentResponderRail');

  const sevStyle =
    severity === 'SEV-1'
      ? STYLE_BADGE_ERROR
      : severity === 'SEV-2'
        ? STYLE_BADGE_WARNING
        : STYLE_BADGE_INFO;

  const merged = mergeProps({
    themeTarget: themeProps('IncidentResponderRail', { severity }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-4'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Siren className="w-4 h-4" style={STYLE_ERROR_MAIN} aria-hidden="true" />
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold uppercase" style={sevStyle}>
              {severity}
            </span>
            <span className="text-xs font-mono font-semibold" style={STYLE_TEXT_SECONDARY}>
              {incidentId}
            </span>
          </div>
          <h3 className="text-sm font-bold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="prism-well rounded-xl p-3 border flex flex-col gap-2" style={STYLE_BORDER_DIVIDER}>
          <div className="flex items-center gap-1.5 text-xs font-semibold" style={STYLE_TEXT_SECONDARY}>
            <UserCheck className="w-3.5 h-3.5" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
            <span>Responder Roles</span>
          </div>
          <ul className="flex flex-col gap-1.5 text-xs">
            {responders.map((r) => (
              <li key={r.role} className="flex items-center justify-between gap-2">
                <span style={STYLE_TEXT_SECONDARY}>{r.role}</span>
                <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>{r.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="prism-well rounded-xl p-3 border flex flex-col gap-2" style={STYLE_BORDER_DIVIDER}>
          <div className="flex items-center gap-1.5 text-xs font-semibold" style={STYLE_TEXT_SECONDARY}>
            <Pin className="w-3.5 h-3.5" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
            <span>Pinned Snapshots</span>
          </div>
          <ul className="flex flex-col gap-1.5 text-xs font-mono">
            {pinnedSnapshots.map((snap) => (
              <li key={snap} className="prism-chip rounded-lg px-2 py-1 truncate" style={STYLE_TEXT_PRIMARY}>
                {snap}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold" style={STYLE_TEXT_SECONDARY}>
          Activity Log
        </span>
        <ol className="flex flex-col gap-2">
          {timeline.map((entry) => (
            <li
              key={entry.id}
              className="prism-well rounded-xl px-3 py-2 border flex flex-col gap-0.5 text-xs"
              style={STYLE_BORDER_DIVIDER}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>{entry.author}</span>
                <span style={STYLE_TEXT_SECONDARY}>{entry.timestamp}</span>
              </div>
              <p style={STYLE_TEXT_SECONDARY}>{entry.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export const IncidentResponderRail = /*#__PURE__*/ memoWithDisplayName(
  IncidentResponderRailInner,
  'IncidentResponderRail'
);
