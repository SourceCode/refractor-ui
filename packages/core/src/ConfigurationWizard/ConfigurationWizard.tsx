'use client';

import { useState, type ReactNode } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface ConfigurationWizardStep {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly canProceed?: boolean;
  readonly content: ReactNode;
}

export interface ConfigurationWizardProps extends BaseProps<HTMLDivElement> {
  /** Dialog title shown in the wizard header. */
  title?: string;
  /** Sequential guided wizard steps. */
  steps: ReadonlyArray<ConfigurationWizardStep>;
  /** Controlled active step index (0-based). */
  activeStepIndex?: number;
  /** Callback fired when navigating between steps. */
  onStepChange?: (index: number) => void;
  /** Callback fired when Finish is clicked on the final step. */
  onFinish?: () => void;
  /** Callback fired when Cancel is clicked. */
  onCancel?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('configuration-wizard');
const RAIL_CLASS = /*#__PURE__*/ stableClassName('configuration-wizard', 'rail');
const STAGE_CLASS = /*#__PURE__*/ stableClassName('configuration-wizard', 'stage');

function ConfigurationWizardInner({
  title = 'Configuration Wizard',
  steps,
  activeStepIndex,
  onStepChange,
  onFinish,
  onCancel,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ConfigurationWizardProps) {
  const override = useComponentOverride('ConfigurationWizard');
  const [internalIdx, setInternalIdx] = useState(0);
  const safeIdx =
    steps.length > 0
      ? Math.min(steps.length - 1, Math.max(0, activeStepIndex ?? internalIdx))
      : 0;
  const currentStep = steps[safeIdx];
  const isFirst = safeIdx === 0;
  const isLast = safeIdx >= steps.length - 1;
  const canProceed = currentStep?.canProceed ?? true;

  const goTo = (nextIdx: number) => {
    const clamped = Math.min(steps.length - 1, Math.max(0, nextIdx));
    if (activeStepIndex === undefined) setInternalIdx(clamped);
    onStepChange?.(clamped);
  };

  const merged = mergeProps({
    themeTarget: themeProps('ConfigurationWizard', { step: safeIdx + 1 }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden flex flex-col`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="dialog" aria-label={title} {...rest} {...merged}>
      <div
        className="px-4 py-2.5 border-b flex items-center justify-between gap-2"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
          {title}
        </h3>
        <span className="text-[11px] font-mono tabular-nums" style={STYLE_TEXT_SECONDARY}>
          Step {steps.length > 0 ? safeIdx + 1 : 0} of {steps.length}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[190px_1fr] min-h-[200px]">
        <ol
          aria-label="Wizard steps"
          className={`${RAIL_CLASS} p-3 border-b md:border-b-0 md:border-r space-y-1.5`}
          style={{ borderColor: 'var(--prism-border-divider)' }}
        >
          {steps.map((step, idx) => {
            const isCurrent = idx === safeIdx;
            const isComplete = idx < safeIdx;
            return (
              <li
                key={step.id}
                aria-current={isCurrent ? 'step' : undefined}
                className={`rounded-xl px-2.5 py-1.5 text-xs flex items-center gap-2 ${
                  isCurrent ? 'prism-crystal font-semibold' : 'opacity-75'
                }`}
                style={STYLE_TEXT_PRIMARY}
              >
                <span className="w-5 h-5 rounded-full prism-well inline-flex items-center justify-center text-[10px] font-mono shrink-0">
                  {isComplete ? '✓' : idx + 1}
                </span>
                <span className="truncate">{step.title}</span>
              </li>
            );
          })}
        </ol>

        <div className={`${STAGE_CLASS} p-4 flex flex-col gap-2`}>
          {currentStep ? (
            <>
              <div>
                <h4 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
                  {currentStep.title}
                </h4>
                {currentStep.subtitle ? (
                  <p className="text-xs mt-0.5" style={STYLE_TEXT_SECONDARY}>
                    {currentStep.subtitle}
                  </p>
                ) : null}
              </div>
              <div className="mt-1 flex-1">{currentStep.content}</div>
            </>
          ) : null}
        </div>
      </div>

      <div
        className="px-4 py-2.5 border-t flex items-center justify-between gap-2"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <button
          type="button"
          onClick={onCancel}
          className="prism-btn-secondary prism-focus-prismatic rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer"
        >
          Cancel
        </button>
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => goTo(safeIdx - 1)}
            className="prism-btn-secondary prism-focus-prismatic rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            &lt; Back
          </button>
          {isLast ? (
            <button
              type="button"
              disabled={!canProceed}
              onClick={onFinish}
              className="prism-btn-primary prism-focus-prismatic rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              Finish
            </button>
          ) : (
            <button
              type="button"
              disabled={!canProceed}
              onClick={() => goTo(safeIdx + 1)}
              className="prism-btn-primary prism-focus-prismatic rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              Next &gt;
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export const ConfigurationWizard = /*#__PURE__*/ memoWithDisplayName(
  ConfigurationWizardInner,
  'ConfigurationWizard'
);
