'use client';

import { ShieldCheck } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import {
  STYLE_BADGE_ERROR,
  STYLE_BADGE_SUCCESS,
  STYLE_BADGE_WARNING,
  STYLE_BG_ERROR,
  STYLE_BG_SUCCESS,
  STYLE_BG_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_ERROR_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SloSlotState = 'ok' | 'degraded' | 'breach';

export interface SloErrorBudgetTrackerProps extends BaseProps<HTMLDivElement> {
  /** SLO title. */
  title?: string;
  /** Target uptime percentage (e.g. 99.95). */
  targetPct?: number;
  /** Current measured uptime percentage (e.g. 99.97). */
  currentPct?: number;
  /** Remaining error budget percentage (0..100). */
  remainingBudgetPct?: number;
  /** Rolling window label (e.g. '30d rolling'). */
  windowLabel?: string;
  /** Historical status slots across the rolling window. */
  historySlots?: ReadonlyArray<SloSlotState>;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('slo-error-budget-tracker');

const DEFAULT_HISTORY: ReadonlyArray<SloSlotState> = [
  'ok', 'ok', 'ok', 'ok', 'ok', 'degraded', 'ok', 'ok', 'ok', 'ok',
  'ok', 'breach', 'ok', 'ok', 'ok', 'ok', 'ok', 'degraded', 'ok', 'ok',
];

function SloErrorBudgetTrackerInner({
  title = 'Checkout API Availability SLO',
  targetPct = 99.95,
  currentPct = 99.97,
  remainingBudgetPct = 64.2,
  windowLabel = '30d rolling',
  historySlots = DEFAULT_HISTORY,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SloErrorBudgetTrackerProps) {
  const override = useComponentOverride('SloErrorBudgetTracker');
  const clampedBudget = clampNumber(remainingBudgetPct, 0, 100);
  const status = currentPct < targetPct || clampedBudget <= 10 ? 'breached' : clampedBudget <= 35 ? 'at-risk' : 'healthy';

  const merged = mergeProps({
    themeTarget: themeProps('SloErrorBudgetTracker', { status }),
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
          <ShieldCheck className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <span
          className="px-2 py-0.5 rounded-full text-[11px] font-bold uppercase"
          style={
            status === 'breached'
              ? STYLE_BADGE_ERROR
              : status === 'at-risk'
                ? STYLE_BADGE_WARNING
                : STYLE_BADGE_SUCCESS
          }
        >
          {status}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
        <div className="prism-well rounded-xl p-3 border" style={STYLE_BORDER_DIVIDER}>
          <div className="text-[11px] uppercase" style={STYLE_TEXT_SECONDARY}>Current Uptime</div>
          <div
            className="text-xl font-bold mt-1"
            style={currentPct >= targetPct ? STYLE_SUCCESS_MAIN : STYLE_ERROR_MAIN}
          >
            {currentPct.toFixed(2)}%
          </div>
        </div>
        <div className="prism-well rounded-xl p-3 border" style={STYLE_BORDER_DIVIDER}>
          <div className="text-[11px] uppercase" style={STYLE_TEXT_SECONDARY}>SLO Target</div>
          <div className="text-xl font-bold mt-1" style={STYLE_TEXT_PRIMARY}>
            {targetPct.toFixed(2)}%
          </div>
        </div>
        <div className="prism-well rounded-xl p-3 border" style={STYLE_BORDER_DIVIDER}>
          <div className="text-[11px] uppercase" style={STYLE_TEXT_SECONDARY}>Error Budget Left</div>
          <div
            className="text-xl font-bold mt-1"
            style={
              clampedBudget <= 10
                ? STYLE_ERROR_MAIN
                : clampedBudget <= 35
                  ? STYLE_WARNING_MAIN
                  : STYLE_SUCCESS_MAIN
            }
          >
            {clampedBudget.toFixed(1)}%
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          <span>Historical Compliance ({windowLabel})</span>
          <span>{historySlots.length} intervals</span>
        </div>
        <div className="flex items-center gap-1 h-4" role="img" aria-label={`SLO compliance history across ${historySlots.length} intervals`}>
          {historySlots.map((slot, idx) => (
            <span
              key={`slot-${String(idx)}-${slot}`}
              className="flex-1 h-full rounded-sm"
              style={
                slot === 'breach'
                  ? STYLE_BG_ERROR
                  : slot === 'degraded'
                    ? STYLE_BG_WARNING
                    : STYLE_BG_SUCCESS
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export const SloErrorBudgetTracker = /*#__PURE__*/ memoWithDisplayName(
  SloErrorBudgetTrackerInner,
  'SloErrorBudgetTracker'
);
