'use client';

import { useCallback, useId, useState } from 'react';
import { Check, HelpCircle, Plus, Sparkles, Star, Trash2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type WheelMode = 'stamp' | 'burst';
export type StampEmoteKind = 'plus-one' | 'check' | 'star' | 'question';

export interface PlacedStamp {
  id: string;
  kind: StampEmoteKind;
  label: string;
}

export interface StampReactionEmoteWheelProps extends BaseProps<HTMLDivElement> {
  /** Controlled picker mode (`'stamp'` = persistent stamps, `'burst'` = ephemeral reaction bursts). */
  mode?: WheelMode;
  /** Initial uncontrolled mode (defaults to `'stamp'`). */
  defaultMode?: WheelMode;
  /** Callback when switching between stamp and reaction burst modes. */
  onModeChange?: (mode: WheelMode) => void;
  /** Callback invoked when a persistent stamp is dropped. */
  onDropStamp?: (stamp: PlacedStamp) => void;
  /** Callback invoked when an ephemeral reaction burst is triggered. */
  onTriggerBurst?: (kind: StampEmoteKind, label: string) => void;
  /** Disables wheel buttons and mode toggle. */
  disabled?: boolean;
}

interface EmoteOption {
  id: StampEmoteKind;
  label: string;
  shortTag: string;
  positionClass: string;
}

const EMOTES: ReadonlyArray<EmoteOption> = [
  { id: 'plus-one', label: '+1', shortTag: '+1', positionClass: 'top-2 left-1/2 -translate-x-1/2' },
  { id: 'check', label: 'Approve', shortTag: 'Checkmark', positionClass: 'right-2 top-1/2 -translate-y-1/2' },
  { id: 'star', label: 'Highlight', shortTag: 'Star', positionClass: 'bottom-2 left-1/2 -translate-x-1/2' },
  { id: 'question', label: 'Question', shortTag: '?', positionClass: 'left-2 top-1/2 -translate-y-1/2' },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('stamp-reaction-emote-wheel');

function renderEmoteIcon(kind: StampEmoteKind) {
  switch (kind) {
    case 'plus-one':
      return <Plus aria-hidden="true" className="w-4 h-4" />;
    case 'check':
      return <Check aria-hidden="true" className="w-4 h-4" />;
    case 'star':
      return <Star aria-hidden="true" className="w-4 h-4" />;
    case 'question':
      return <HelpCircle aria-hidden="true" className="w-4 h-4" />;
  }
}

function StampReactionEmoteWheelInner({
  mode,
  defaultMode = 'stamp',
  onModeChange,
  onDropStamp,
  onTriggerBurst,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: StampReactionEmoteWheelProps) {
  const override = useComponentOverride('StampReactionEmoteWheel');
  const headingId = useId();

  const [activeMode, setActiveMode] = useControllableState<WheelMode>({
    value: mode,
    defaultValue: defaultMode,
    onChange: onModeChange,
  });

  const [stamps, setStamps] = useState<ReadonlyArray<PlacedStamp>>([]);
  const [lastBurst, setLastBurst] = useState<string>('');

  const handleEmoteClick = useCallback(
    (opt: EmoteOption) => {
      if (disabled) {
        return;
      }
      if (activeMode === 'stamp') {
        const nextStamp: PlacedStamp = {
          id: `${opt.id}-${stamps.length + 1}`,
          kind: opt.id,
          label: opt.shortTag,
        };
        setStamps((prev) => [...prev, nextStamp]);
        onDropStamp?.(nextStamp);
      } else {
        setLastBurst(`Triggered ${opt.label} reaction burst!`);
        onTriggerBurst?.(opt.id, opt.label);
      }
    },
    [activeMode, disabled, onDropStamp, onTriggerBurst, stamps.length]
  );

  const handleClearStamps = useCallback(() => {
    if (disabled) {
      return;
    }
    setStamps([]);
  }, [disabled]);

  const merged = mergeProps({
    themeTarget: themeProps('StampReactionEmoteWheel', {
      mode: activeMode,
      stampCount: stamps.length,
      disabled,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab flex flex-col gap-3 p-4 w-full max-w-full min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div
      ref={ref}
      role="region"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : headingId}
      {...rest}
      {...merged}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            <Sparkles className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Stamp &amp; Reaction Wheel
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {activeMode === 'stamp'
                ? 'Drop persistent stamps onto the board'
                : 'Trigger ephemeral live reaction bursts'}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Wheel mode"
          className="prism-well p-1 rounded-full inline-flex items-center gap-1"
        >
          <button
            type="button"
            disabled={disabled}
            aria-pressed={activeMode === 'stamp'}
            data-testid="wheel-mode-stamp"
            onClick={() => setActiveMode('stamp')}
            className={cx(
              'prism-focus-ring h-7 px-2.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
              activeMode === 'stamp' ? 'prism-crystal' : 'border-transparent'
            )}
            style={{
              color: activeMode === 'stamp' ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
              borderColor: activeMode === 'stamp' ? 'var(--prism-primary-main)' : 'transparent',
            }}
          >
            Stamps
          </button>
          <button
            type="button"
            disabled={disabled}
            aria-pressed={activeMode === 'burst'}
            data-testid="wheel-mode-burst"
            onClick={() => setActiveMode('burst')}
            className={cx(
              'prism-focus-ring h-7 px-2.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
              activeMode === 'burst' ? 'prism-crystal' : 'border-transparent'
            )}
            style={{
              color: activeMode === 'burst' ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
              borderColor: activeMode === 'burst' ? 'var(--prism-primary-main)' : 'transparent',
            }}
          >
            Emote Bursts
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div
          data-testid="radial-wheel"
          className="prism-well relative w-44 h-44 rounded-full border shrink-0 flex items-center justify-center"
          style={STYLE_BORDER_DIVIDER}
        >
          <span className="text-[11px] font-semibold uppercase tracking-wide" style={STYLE_TEXT_SECONDARY}>
            {activeMode === 'stamp' ? 'Stamp' : 'Burst'}
          </span>

          {EMOTES.map((opt) => (
            <button
              key={opt.id}
              type="button"
              disabled={disabled}
              aria-label={`${activeMode === 'stamp' ? 'Drop' : 'Burst'} ${opt.shortTag}`}
              data-testid={`wheel-emote-${opt.id}`}
              onClick={() => handleEmoteClick(opt)}
              className={cx(
                'prism-crystal prism-focus-ring absolute w-11 h-11 rounded-full border inline-flex flex-col items-center justify-center text-[10px] font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
                opt.positionClass
              )}
              style={{
                borderColor: 'var(--prism-primary-main)',
                color: 'var(--prism-primary-main)',
              }}
            >
              {renderEmoteIcon(opt.id)}
            </button>
          ))}
        </div>

        <div className="flex-1 min-w-[180px] flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
              Placed Stamps ({stamps.length})
            </span>
            <button
              type="button"
              disabled={disabled || stamps.length === 0}
              aria-label="Clear stamps"
              onClick={handleClearStamps}
              className="prism-btn-secondary prism-focus-ring h-7 px-2 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <Trash2 aria-hidden="true" className="w-3 h-3" />
              <span>Clear</span>
            </button>
          </div>

          <div
            data-testid="placed-stamps-tray"
            className="prism-well rounded-xl p-2.5 min-h-[84px] border flex flex-wrap content-start gap-1.5"
            style={STYLE_BORDER_DIVIDER}
          >
            {stamps.length === 0 ? (
              <span className="text-xs" style={STYLE_TEXT_SECONDARY}>
                Pick any radial emote to drop a stamp.
              </span>
            ) : (
              stamps.map((stamp) => (
                <span
                  key={stamp.id}
                  className="prism-crystal px-2.5 py-1 rounded-full text-xs font-semibold border inline-flex items-center gap-1"
                  style={{
                    borderColor: 'var(--prism-primary-main)',
                    color: 'var(--prism-text-primary)',
                  }}
                >
                  {stamp.label}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {lastBurst || `${stamps.length} persistent stamp${stamps.length === 1 ? '' : 's'} placed`}
      </div>
    </div>
  );
}

export const StampReactionEmoteWheel = /*#__PURE__*/ memoWithDisplayName(
  StampReactionEmoteWheelInner,
  'StampReactionEmoteWheel'
);
