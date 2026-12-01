'use client';

import { useState } from 'react';
import { ChevronDown, Layers, Repeat } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type LoopMode = 'once' | '3-times' | 'forever' | 'custom';

export type FrameDisposalMethod = 'automatic' | 'do-not-dispose' | 'dispose';

export type AnimationExportFormat = 'GIF' | 'APNG' | 'WebP';

export interface LoopFrameDisposalState {
  loopMode: LoopMode;
  customLoopCount: number;
  disposalMethod: FrameDisposalMethod;
  exportFormat: AnimationExportFormat;
}

type LoopFrameDisposalBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface LoopFrameDisposalBarProps extends LoopFrameDisposalBarBaseProps {
  /** Controlled state for loop, disposal, and export format. */
  value?: Partial<LoopFrameDisposalState>;
  /** Initial loop repetition mode. */
  defaultLoopMode?: LoopMode;
  /** Initial custom loop count when loopMode is 'custom'. */
  defaultCustomLoopCount?: number;
  /** Initial per-frame disposal method. */
  defaultDisposalMethod?: FrameDisposalMethod;
  /** Initial export format badge selection. */
  defaultExportFormat?: AnimationExportFormat;
  /** Fired whenever loop mode, custom count, disposal method, or export format changes. */
  onChange?: (state: LoopFrameDisposalState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('loop-frame-disposal-bar');

const LOOP_OPTIONS: ReadonlyArray<{ value: LoopMode; label: string }> = [
  { value: 'once', label: 'Once' },
  { value: '3-times', label: '3 Times' },
  { value: 'forever', label: 'Forever' },
  { value: 'custom', label: 'Custom' },
];

const DISPOSAL_OPTIONS: ReadonlyArray<{ value: FrameDisposalMethod; label: string }> = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'do-not-dispose', label: 'Do Not Dispose' },
  { value: 'dispose', label: 'Dispose' },
];

const EXPORT_FORMATS: ReadonlyArray<AnimationExportFormat> = ['GIF', 'APNG', 'WebP'];

function LoopFrameDisposalBarInner({
  value,
  defaultLoopMode = 'forever',
  defaultCustomLoopCount = 5,
  defaultDisposalMethod = 'automatic',
  defaultExportFormat = 'GIF',
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: LoopFrameDisposalBarProps) {
  const override = useComponentOverride('LoopFrameDisposalBar');

  const [internalState, setInternalState] = useState<LoopFrameDisposalState>({
    loopMode: defaultLoopMode,
    customLoopCount: Math.max(1, defaultCustomLoopCount),
    disposalMethod: defaultDisposalMethod,
    exportFormat: defaultExportFormat,
  });

  const current: LoopFrameDisposalState = {
    loopMode: value?.loopMode ?? internalState.loopMode,
    customLoopCount: value?.customLoopCount ?? internalState.customLoopCount,
    disposalMethod: value?.disposalMethod ?? internalState.disposalMethod,
    exportFormat: value?.exportFormat ?? internalState.exportFormat,
  };

  const commit = (patch: Partial<LoopFrameDisposalState>) => {
    const next: LoopFrameDisposalState = {
      loopMode: patch.loopMode ?? current.loopMode,
      customLoopCount: Math.min(999, Math.max(1, patch.customLoopCount ?? current.customLoopCount)),
      disposalMethod: patch.disposalMethod ?? current.disposalMethod,
      exportFormat: patch.exportFormat ?? current.exportFormat,
    };
    setInternalState(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('LoopFrameDisposalBar', {
      loopMode: current.loopMode,
      exportFormat: current.exportFormat,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-2.5 flex flex-wrap items-center gap-2.5'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <label
        className="prism-chip h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs"
        style={STYLE_BORDER_DIVIDER}
      >
        <Repeat
          className="w-3.5 h-3.5 block shrink-0 prism-contain-box"
          style={STYLE_PRIMARY_MAIN}
          aria-hidden="true"
        />
        <span className="shrink-0" style={STYLE_TEXT_SECONDARY}>
          Loop:
        </span>
        <span className="relative inline-flex items-center">
          <select
            aria-label="Playback loop repetition"
            value={current.loopMode}
            onChange={(e) => commit({ loopMode: e.target.value as LoopMode })}
            className="appearance-none bg-transparent font-medium text-xs pr-4 focus-visible:outline-none cursor-pointer"
            style={STYLE_TEXT_PRIMARY}
          >
            {LOOP_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="w-3 h-3 pointer-events-none shrink-0 absolute right-0 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
            style={STYLE_TEXT_SECONDARY}
            aria-hidden="true"
          />
        </span>
      </label>

      {current.loopMode === 'custom' && (
        <label
          className="prism-chip h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs"
          style={STYLE_BORDER_DIVIDER}
        >
          <span className="shrink-0" style={STYLE_TEXT_SECONDARY}>
            Count
          </span>
          <input
            type="number"
            aria-label="Custom loop count"
            min={1}
            max={999}
            value={current.customLoopCount}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              if (!Number.isNaN(parsed)) {
                commit({ customLoopCount: Math.round(parsed) });
              }
            }}
            className="w-12 bg-transparent font-mono text-xs text-right focus-visible:outline-none"
            style={STYLE_TEXT_PRIMARY}
          />
        </label>
      )}

      <label
        className="prism-chip h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs"
        style={STYLE_BORDER_DIVIDER}
      >
        <Layers
          className="w-3.5 h-3.5 block shrink-0 prism-contain-box"
          style={STYLE_TEXT_SECONDARY}
          aria-hidden="true"
        />
        <span className="shrink-0" style={STYLE_TEXT_SECONDARY}>
          Disposal:
        </span>
        <span className="relative inline-flex items-center">
          <select
            aria-label="Frame disposal method"
            value={current.disposalMethod}
            onChange={(e) => commit({ disposalMethod: e.target.value as FrameDisposalMethod })}
            className="appearance-none bg-transparent font-medium text-xs pr-4 focus-visible:outline-none cursor-pointer"
            style={STYLE_TEXT_PRIMARY}
          >
            {DISPOSAL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="w-3 h-3 pointer-events-none shrink-0 absolute right-0 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
            style={STYLE_TEXT_SECONDARY}
            aria-hidden="true"
          />
        </span>
      </label>

      <div
        role="group"
        aria-label="Export format"
        className="prism-chip ml-auto h-8 p-0.5 rounded-xl border inline-flex items-center gap-0.5"
        style={STYLE_BORDER_DIVIDER}
      >
        {EXPORT_FORMATS.map((fmt) => {
          const active = current.exportFormat === fmt;
          return (
            <button
              key={fmt}
              type="button"
              aria-pressed={active}
              onClick={() => commit({ exportFormat: fmt })}
              className="h-7 px-2.5 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-colors"
              style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
            >
              {fmt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const LoopFrameDisposalBar = /*#__PURE__*/ memoWithDisplayName(
  LoopFrameDisposalBarInner,
  'LoopFrameDisposalBar'
);
