'use client';

import { Bug, Users } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import {
  STYLE_BADGE_ERROR,
  STYLE_BADGE_WARNING,
  STYLE_BG_ERROR,
  STYLE_BORDER_DIVIDER,
  STYLE_ERROR_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface TrackedErrorGroup {
  id: string;
  fingerprint: string;
  exceptionType: string;
  message: string;
  service: string;
  firstSeen: string;
  lastSeen: string;
  occurrences: number;
  affectedUsers: number;
  severity: 'critical' | 'warning';
  hourlyTrend: ReadonlyArray<number>;
}

type ErrorTrackingGrouperBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface ErrorTrackingGrouperProps extends ErrorTrackingGrouperBaseProps {
  /** Deduplicated exception groups keyed by stack fingerprint. */
  groups?: ReadonlyArray<TrackedErrorGroup>;
  /** Header title. */
  title?: string;
  /** Callback fired when an exception group is clicked. */
  onSelectGroup?: (group: TrackedErrorGroup) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('error-tracking-grouper');

const DEFAULT_GROUPS: ReadonlyArray<TrackedErrorGroup> = [
  {
    id: 'err-1',
    fingerprint: 'fp:9a4e1c',
    exceptionType: 'GatewayTimeoutError',
    message: 'Upstream Stripe charge call exceeded 3000ms deadline',
    service: 'checkout-svc',
    firstSeen: '2d ago',
    lastSeen: '12s ago',
    occurrences: 1420,
    affectedUsers: 318,
    severity: 'critical',
    hourlyTrend: [4, 6, 12, 34, 58, 49, 62],
  },
  {
    id: 'err-2',
    fingerprint: 'fp:3b8d0f',
    exceptionType: 'TypeError',
    message: 'Cannot read properties of undefined (reading "currency")',
    service: 'pricing-engine',
    firstSeen: '6h ago',
    lastSeen: '4m ago',
    occurrences: 286,
    affectedUsers: 74,
    severity: 'warning',
    hourlyTrend: [2, 8, 15, 11, 9, 14, 10],
  },
];

function ErrorTrackingGrouperInner({
  groups = DEFAULT_GROUPS,
  title = 'Error Tracking Inbox',
  onSelectGroup,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ErrorTrackingGrouperProps) {
  const override = useComponentOverride('ErrorTrackingGrouper');

  const merged = mergeProps({
    themeTarget: themeProps('ErrorTrackingGrouper', { count: groups.length }),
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
          <Bug className="w-4 h-4" style={STYLE_ERROR_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
          {groups.length} fingerprints
        </span>
      </div>

      {groups.length === 0 ? (
        <div role="status" className="prism-well rounded-xl p-5 text-center text-xs" style={STYLE_TEXT_SECONDARY}>
          Zero unresolved exception groups.
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {groups.map((grp) => {
            const maxBar = Math.max(1, ...grp.hourlyTrend);
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => onSelectGroup?.(grp)}
                className="w-full text-left prism-well rounded-xl p-3 flex flex-col gap-2 border cursor-pointer"
                style={STYLE_BORDER_DIVIDER}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase"
                        style={grp.severity === 'critical' ? STYLE_BADGE_ERROR : STYLE_BADGE_WARNING}
                      >
                        {grp.exceptionType}
                      </span>
                      <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
                        {grp.service} · {grp.fingerprint}
                      </span>
                    </div>
                    <p className="text-xs font-mono mt-1 truncate" style={STYLE_TEXT_PRIMARY}>
                      {grp.message}
                    </p>
                  </div>

                  <div className="flex items-end gap-0.5 h-7 shrink-0" aria-hidden="true">
                    {grp.hourlyTrend.map((v, idx) => (
                      <span
                        key={`${grp.id}-bar-${String(idx)}-${String(v)}`}
                        className="w-1.5 rounded-t-sm"
                        style={{ ...STYLE_BG_ERROR, height: `${clampNumber((v / maxBar) * 100, 12, 100).toFixed(0)}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono pt-1.5 border-t" style={STYLE_BORDER_DIVIDER}>
                  <span style={STYLE_TEXT_SECONDARY}>
                    First: <strong style={STYLE_TEXT_PRIMARY}>{grp.firstSeen}</strong> · Last: <strong style={STYLE_TEXT_PRIMARY}>{grp.lastSeen}</strong>
                  </span>
                  <div className="flex items-center gap-3">
                    <span style={STYLE_TEXT_PRIMARY}>{grp.occurrences.toLocaleString()} events</span>
                    <span className="inline-flex items-center gap-1" style={STYLE_TEXT_SECONDARY}>
                      <Users className="w-3 h-3" aria-hidden="true" />
                      {grp.affectedUsers.toLocaleString()} users
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export const ErrorTrackingGrouper = /*#__PURE__*/ memoWithDisplayName(
  ErrorTrackingGrouperInner,
  'ErrorTrackingGrouper'
);
