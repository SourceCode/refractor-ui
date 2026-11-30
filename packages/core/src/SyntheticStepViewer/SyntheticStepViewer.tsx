'use client';

import { useState } from 'react';
import { CheckCircle2, Globe2, PlayCircle, XCircle } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_ERROR,
  STYLE_BADGE_SUCCESS,
  STYLE_BORDER_DIVIDER,
  STYLE_BORDER_PRIMARY,
  STYLE_ERROR_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface SyntheticStepItem {
  id: string;
  label: string;
  durationMs: number;
  status: 'pass' | 'fail';
  assertion: string;
}

export interface ProbeLocationResult {
  region: string;
  status: 'pass' | 'fail';
  totalMs: number;
}

export interface SyntheticStepViewerProps extends BaseProps<HTMLDivElement> {
  /** Synthetic test title. */
  title?: string;
  /** Ordered browser or API playback steps. */
  steps?: ReadonlyArray<SyntheticStepItem>;
  /** Global probe location summary results. */
  locations?: ReadonlyArray<ProbeLocationResult>;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('synthetic-step-viewer');

const DEFAULT_STEPS: ReadonlyArray<SyntheticStepItem> = [
  { id: 'st-1', label: 'GET /login (Load Sign-in Page)', durationMs: 184, status: 'pass', assertion: 'Status == 200 & DOM contains #login-form' },
  { id: 'st-2', label: 'POST /api/auth/session', durationMs: 112, status: 'pass', assertion: 'JSON $.authenticated === true' },
  { id: 'st-3', label: 'POST /api/v2/checkout', durationMs: 3042, status: 'fail', assertion: 'Expected latency < 1000ms (got 3042ms)' },
];

const DEFAULT_LOCATIONS: ReadonlyArray<ProbeLocationResult> = [
  { region: 'us-east-1 (Virginia)', status: 'pass', totalMs: 620 },
  { region: 'eu-central-1 (Frankfurt)', status: 'fail', totalMs: 3338 },
  { region: 'ap-northeast-1 (Tokyo)', status: 'pass', totalMs: 745 },
];

function SyntheticStepViewerInner({
  title = 'Checkout E2E Synthetic Journey',
  steps = DEFAULT_STEPS,
  locations = DEFAULT_LOCATIONS,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SyntheticStepViewerProps) {
  const override = useComponentOverride('SyntheticStepViewer');
  const [activeStepId, setActiveStepId] = useState<string>(steps[0]?.id ?? '');

  const activeStep = steps.find((s) => s.id === activeStepId) ?? steps[0] ?? null;

  const merged = mergeProps({
    themeTarget: themeProps('SyntheticStepViewer', { stepCount: steps.length }),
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
          <PlayCircle className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
          {steps.length} steps · {locations.length} probe regions
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {steps.map((step, idx) => {
          const isSelected = activeStep?.id === step.id;
          return (
            <button
              key={step.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveStepId(step.id)}
              className="w-full text-left prism-well rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 border cursor-pointer"
              style={isSelected ? STYLE_BORDER_PRIMARY : STYLE_BORDER_DIVIDER}
            >
              <div className="flex items-center gap-2 min-w-0">
                {step.status === 'pass' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={STYLE_SUCCESS_MAIN} aria-hidden="true" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0" style={STYLE_ERROR_MAIN} aria-hidden="true" />
                )}
                <span className="text-xs font-mono font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
                  {idx + 1}. {step.label}
                </span>
              </div>
              <span className="text-xs font-mono shrink-0" style={STYLE_TEXT_SECONDARY}>
                {step.durationMs}ms
              </span>
            </button>
          );
        })}
      </div>

      {activeStep ? (
        <div className="prism-well rounded-xl p-3 border text-xs font-mono flex flex-col gap-1" style={STYLE_BORDER_DIVIDER}>
          <span style={STYLE_TEXT_SECONDARY}>Assertion Result:</span>
          <span style={activeStep.status === 'fail' ? STYLE_ERROR_MAIN : STYLE_SUCCESS_MAIN}>
            {activeStep.assertion}
          </span>
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold" style={STYLE_TEXT_SECONDARY}>
          <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Global Probe Locations</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {locations.map((loc) => (
            <div
              key={loc.region}
              className="prism-well rounded-xl p-2.5 border flex items-center justify-between gap-2 text-xs font-mono"
              style={STYLE_BORDER_DIVIDER}
            >
              <span className="truncate" style={STYLE_TEXT_PRIMARY}>{loc.region}</span>
              <span
                className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase shrink-0"
                style={loc.status === 'pass' ? STYLE_BADGE_SUCCESS : STYLE_BADGE_ERROR}
              >
                {loc.totalMs}ms
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const SyntheticStepViewer = /*#__PURE__*/ memoWithDisplayName(
  SyntheticStepViewerInner,
  'SyntheticStepViewer'
);
