'use client';

import { useState } from 'react';
import {
  ChevronDown,
  Circle,
  PauseCircle,
  Play,
  Plus,
  Square,
  Workflow,
  X,
} from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_ERROR,
  STYLE_BADGE_INFO,
  STYLE_BADGE_PRIMARY,
  STYLE_BADGE_SUCCESS,
  STYLE_BADGE_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_ERROR_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type MacroStepCategory = 'edit' | 'adjustment' | 'export';

export type MacroStepStatus = 'idle' | 'running' | 'completed' | 'paused';

export interface MacroStepItem {
  id: string;
  name: string;
  category: MacroStepCategory;
  enabled: boolean;
  modalPause: boolean;
  status: MacroStepStatus;
}

type ActionsMacroRecorderPanelBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface ActionsMacroRecorderPanelProps extends ActionsMacroRecorderPanelBaseProps {
  /** Display name for the macro script. */
  macroName?: string;
  /** Controlled list of macro steps. */
  steps?: ReadonlyArray<MacroStepItem>;
  /** Initial list of macro steps for uncontrolled mode. */
  defaultSteps?: ReadonlyArray<MacroStepItem>;
  /** Fired whenever steps are added, removed, toggled, or updated. */
  onStepsChange?: (steps: ReadonlyArray<MacroStepItem>) => void;
  /** Fired when the user runs the macro with the enabled steps. */
  onRunMacro?: (enabledSteps: ReadonlyArray<MacroStepItem>) => void;
  /** Fired when recording starts or stops. */
  onRecordToggle?: (recording: boolean) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('actions-macro-recorder-panel');

const DEFAULT_STEPS: ReadonlyArray<MacroStepItem> = [
  {
    id: 'step-1',
    name: 'Resize Canvas (2048px)',
    category: 'edit',
    enabled: true,
    modalPause: false,
    status: 'idle',
  },
  {
    id: 'step-2',
    name: 'Auto Contrast & Vibrance',
    category: 'adjustment',
    enabled: true,
    modalPause: true,
    status: 'idle',
  },
  {
    id: 'step-3',
    name: 'Export WebP (85% Quality)',
    category: 'export',
    enabled: true,
    modalPause: false,
    status: 'idle',
  },
];

function statusStyle(status: MacroStepStatus) {
  switch (status) {
    case 'completed':
      return STYLE_BADGE_SUCCESS;
    case 'running':
      return STYLE_BADGE_INFO;
    case 'paused':
      return STYLE_BADGE_WARNING;
    case 'idle':
    default:
      return STYLE_TEXT_SECONDARY;
  }
}

function ActionsMacroRecorderPanelInner({
  macroName = 'Batch Web Export',
  steps: controlledSteps,
  defaultSteps = DEFAULT_STEPS,
  onStepsChange,
  onRunMacro,
  onRecordToggle,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ActionsMacroRecorderPanelProps) {
  const override = useComponentOverride('ActionsMacroRecorderPanel');
  const [internalSteps, setInternalSteps] = useState<ReadonlyArray<MacroStepItem>>(
    () => defaultSteps
  );
  const steps = controlledSteps ?? internalSteps;

  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [newStepName, setNewStepName] = useState<string>('');
  const [newStepCategory, setNewStepCategory] = useState<MacroStepCategory>('edit');
  const [nextSeq, setNextSeq] = useState<number>(() => defaultSteps.length + 1);

  const commitSteps = (next: ReadonlyArray<MacroStepItem>) => {
    if (controlledSteps === undefined) {
      setInternalSteps(next);
    }
    onStepsChange?.(next);
  };

  const handleRecord = () => {
    if (isRecording) return;
    setIsRunning(false);
    setIsRecording(true);
    onRecordToggle?.(true);
  };

  const handleStop = () => {
    if (isRecording) {
      setIsRecording(false);
      onRecordToggle?.(false);
    }
    if (isRunning) {
      setIsRunning(false);
    }
    commitSteps(steps.map((s) => ({ ...s, status: 'idle' })));
  };

  const handlePlay = () => {
    const enabledSteps = steps.filter((s) => s.enabled);
    if (enabledSteps.length === 0) return;

    if (isRecording) {
      setIsRecording(false);
      onRecordToggle?.(false);
    }
    setIsRunning(true);

    let hitPause = false;
    const executed = steps.map((step): MacroStepItem => {
      if (!step.enabled) {
        return { ...step, status: 'idle' };
      }
      if (hitPause) {
        return { ...step, status: 'idle' };
      }
      if (step.modalPause && step.status !== 'paused') {
        hitPause = true;
        return { ...step, status: 'paused' };
      }
      return { ...step, status: 'completed' };
    });

    commitSteps(executed);
    onRunMacro?.(enabledSteps);
  };

  const handleToggleEnabled = (id: string) => {
    commitSteps(
      steps.map((s) => (s.id === id ? { ...s, enabled: !s.enabled, status: 'idle' } : s))
    );
  };

  const handleToggleModalPause = (id: string) => {
    commitSteps(steps.map((s) => (s.id === id ? { ...s, modalPause: !s.modalPause } : s)));
  };

  const handleRemoveStep = (id: string) => {
    commitSteps(steps.filter((s) => s.id !== id));
  };

  const handleAddStep = () => {
    const trimmed = newStepName.trim();
    if (!trimmed) return;
    const seq = nextSeq;
    setNextSeq(seq + 1);
    const created: MacroStepItem = {
      id: `step-${seq}`,
      name: trimmed,
      category: newStepCategory,
      enabled: true,
      modalPause: false,
      status: 'idle',
    };
    commitSteps([...steps, created]);
    setNewStepName('');
  };

  const enabledCount = steps.filter((s) => s.enabled).length;

  const merged = mergeProps({
    themeTarget: themeProps('ActionsMacroRecorderPanel', {
      recording: isRecording,
      running: isRunning,
      stepCount: steps.length,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3.5 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Workflow
            className="w-4 h-4 block shrink-0 prism-contain-box"
            style={STYLE_PRIMARY_MAIN}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
            {macroName}
          </span>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded-full shrink-0"
            style={
              isRecording
                ? STYLE_BADGE_ERROR
                : isRunning
                  ? STYLE_BADGE_SUCCESS
                  : STYLE_TEXT_SECONDARY
            }
          >
            {isRecording ? 'Recording' : isRunning ? 'Executed' : 'Ready'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Record macro"
            aria-pressed={isRecording}
            disabled={isRecording}
            onClick={handleRecord}
            className="prism-chip h-7 px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            style={isRecording ? STYLE_BADGE_ERROR : STYLE_ERROR_MAIN}
          >
            <Circle className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Record</span>
          </button>

          <button
            type="button"
            aria-label="Stop macro"
            disabled={!isRecording && !isRunning}
            onClick={handleStop}
            className="prism-chip h-7 px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_TEXT_PRIMARY}
          >
            <Square className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Stop</span>
          </button>

          <button
            type="button"
            aria-label="Play macro"
            disabled={enabledCount === 0}
            onClick={handlePlay}
            className="h-7 px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_BADGE_PRIMARY}
          >
            <Play className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Play</span>
          </button>
        </div>
      </div>

      <div role="list" aria-label="Macro steps" className="flex flex-col gap-1.5">
        {steps.map((step) => (
          <div
            key={step.id}
            role="listitem"
            className={cx(
              'prism-chip rounded-xl px-2.5 py-1.5 border flex items-center gap-2 text-xs',
              !step.enabled && 'opacity-50'
            )}
            style={STYLE_BORDER_DIVIDER}
          >
            <label className="flex items-center gap-1.5 cursor-pointer shrink-0">
              <input
                type="checkbox"
                aria-label={`Enable step ${step.name}`}
                checked={step.enabled}
                onChange={() => handleToggleEnabled(step.id)}
                className="cursor-pointer"
              />
            </label>

            <button
              type="button"
              aria-label={`Toggle modal pause for ${step.name}`}
              aria-pressed={step.modalPause}
              onClick={() => handleToggleModalPause(step.id)}
              className="h-6 w-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer"
              style={step.modalPause ? STYLE_WARNING_MAIN : STYLE_TEXT_SECONDARY}
            >
              <PauseCircle
                className="w-3.5 h-3.5 block shrink-0 prism-contain-box"
                aria-hidden="true"
              />
            </button>

            <span className="font-medium truncate flex-1 min-w-0" style={STYLE_TEXT_PRIMARY}>
              {step.name}
            </span>

            <span
              className="text-xs font-mono uppercase px-1.5 py-0.5 rounded border shrink-0"
              style={STYLE_BORDER_DIVIDER}
            >
              {step.category}
            </span>

            <span
              className="text-xs font-mono px-2 py-0.5 rounded-full shrink-0"
              style={statusStyle(step.status)}
            >
              {step.status}
            </span>

            <button
              type="button"
              aria-label={`Remove step ${step.name}`}
              onClick={() => handleRemoveStep(step.id)}
              className="h-6 w-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer"
              style={STYLE_TEXT_SECONDARY}
            >
              <X className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
        <input
          type="text"
          aria-label="New macro step name"
          placeholder="Add edit, adjustment, or export step..."
          value={newStepName}
          onChange={(e) => setNewStepName(e.target.value)}
          onKeyDown={(e) => {
            if (!e.nativeEvent.isComposing && e.key === 'Enter') {
              e.preventDefault();
              handleAddStep();
            }
          }}
          className="prism-chip flex-1 min-w-0 h-8 px-2.5 rounded-xl border text-xs focus-visible:outline-none"
          style={STYLE_BORDER_DIVIDER}
        />

        <span
          className="prism-chip h-8 px-2 rounded-xl border relative inline-flex items-center"
          style={STYLE_BORDER_DIVIDER}
        >
          <select
            aria-label="New step category"
            value={newStepCategory}
            onChange={(e) => setNewStepCategory(e.target.value as MacroStepCategory)}
            className="appearance-none bg-transparent text-xs font-medium pr-4 focus-visible:outline-none cursor-pointer"
            style={STYLE_TEXT_PRIMARY}
          >
            <option value="edit">Edit</option>
            <option value="adjustment">Adjustment</option>
            <option value="export">Export</option>
          </select>
          <ChevronDown
            className="w-3 h-3 pointer-events-none shrink-0 absolute right-1.5 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
            style={STYLE_TEXT_SECONDARY}
            aria-hidden="true"
          />
        </span>

        <button
          type="button"
          aria-label="Add macro step"
          disabled={newStepName.trim().length === 0}
          onClick={handleAddStep}
          className="prism-chip h-8 px-3 rounded-xl inline-flex items-center gap-1 text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
          style={STYLE_TEXT_PRIMARY}
        >
          <Plus className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Add Step</span>
        </button>
      </div>
    </div>
  );
}

export const ActionsMacroRecorderPanel = /*#__PURE__*/ memoWithDisplayName(
  ActionsMacroRecorderPanelInner,
  'ActionsMacroRecorderPanel'
);
