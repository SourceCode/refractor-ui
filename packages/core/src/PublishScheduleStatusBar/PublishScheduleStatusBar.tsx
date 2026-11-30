'use client';

import { useState } from 'react';
import { CalendarClock, History, Redo2, Rocket, Save, Undo2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import {
  STYLE_BG_SUCCESS,
  STYLE_BG_WARNING,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type PublishReleaseStatus = 'live' | 'draft' | 'scheduled';

export interface PublishScheduleStatusBarProps extends BaseProps<HTMLDivElement> {
  /** Controlled release status (`live`, `draft`, or `scheduled`). */
  status?: PublishReleaseStatus;
  /** Initial status when uncontrolled. */
  defaultStatus?: PublishReleaseStatus;
  /** Optional version label (e.g. `v2.4 · 2m ago`). */
  versionLabel?: string;
  /** Whether undo action is available. */
  canUndo?: boolean;
  /** Whether redo action is available. */
  canRedo?: boolean;
  /** Fired when Undo is clicked. */
  onUndo?: () => void;
  /** Fired when Redo is clicked. */
  onRedo?: () => void;
  /** Fired when Version Restore is clicked. */
  onRestoreVersion?: () => void;
  /** Fired when Save Draft is clicked. */
  onSaveDraft?: () => void;
  /** Fired when Schedule Publish is clicked. */
  onSchedulePublish?: () => void;
  /** Fired when Push Live is clicked. */
  onPushLive?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('publish-schedule-status-bar');

function PublishScheduleStatusBarInner({
  status: controlledStatus,
  defaultStatus = 'draft',
  versionLabel = 'v1.8 · Unsaved edits',
  canUndo = true,
  canRedo = false,
  onUndo,
  onRedo,
  onRestoreVersion,
  onSaveDraft,
  onSchedulePublish,
  onPushLive,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: PublishScheduleStatusBarProps) {
  const override = useComponentOverride('PublishScheduleStatusBar');
  const [internalStatus, setInternalStatus] = useState<PublishReleaseStatus>(defaultStatus);
  const activeStatus = controlledStatus ?? internalStatus;

  const handleSaveDraft = () => {
    if (controlledStatus === undefined) setInternalStatus('draft');
    onSaveDraft?.();
  };

  const handleSchedule = () => {
    if (controlledStatus === undefined) setInternalStatus('scheduled');
    onSchedulePublish?.();
  };

  const handlePushLive = () => {
    if (controlledStatus === undefined) setInternalStatus('live');
    onPushLive?.();
  };

  const merged = mergeProps({
    themeTarget: themeProps('PublishScheduleStatusBar', { status: activeStatus }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Publish Schedule Status Bar" {...rest} {...merged}>
      <div className="flex flex-wrap items-center gap-2">
        <span
          role="status"
          aria-live="polite"
          className="prism-well px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold capitalize"
          style={STYLE_TEXT_PRIMARY}
        >
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full shrink-0"
            style={activeStatus === 'live' ? STYLE_BG_SUCCESS : STYLE_BG_WARNING}
          />
          <span>{activeStatus}</span>
        </span>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {versionLabel}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          disabled={!canUndo}
          aria-label="Undo"
          onClick={onUndo}
          className="prism-btn-secondary prism-focus-ring p-1.5 rounded-full cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <Undo2 aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          disabled={!canRedo}
          aria-label="Redo"
          onClick={onRedo}
          className="prism-btn-secondary prism-focus-ring p-1.5 rounded-full cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <Redo2 aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          aria-label="Restore version"
          onClick={onRestoreVersion}
          className="prism-btn-secondary prism-focus-ring p-1.5 rounded-full cursor-pointer"
        >
          <History aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleSaveDraft}
          className="prism-btn-secondary prism-focus-ring px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Save aria-hidden="true" className="w-3.5 h-3.5" />
          <span>Save Draft</span>
        </button>
        <button
          type="button"
          onClick={handleSchedule}
          className="prism-btn-secondary prism-focus-ring px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
        >
          <CalendarClock aria-hidden="true" className="w-3.5 h-3.5" />
          <span>Schedule</span>
        </button>
        <button
          type="button"
          onClick={handlePushLive}
          className="prism-btn-primary prism-focus-ring px-3.5 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Rocket aria-hidden="true" className="w-3.5 h-3.5" />
          <span>Push Live</span>
        </button>
      </div>
    </div>
  );
}

export const PublishScheduleStatusBar = /*#__PURE__*/ memoWithDisplayName(
  PublishScheduleStatusBarInner,
  'PublishScheduleStatusBar'
);
