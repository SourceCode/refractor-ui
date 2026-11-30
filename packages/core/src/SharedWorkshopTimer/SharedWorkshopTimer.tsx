'use client';

import { useCallback, useEffect, useId, useState } from 'react';
import { Music, Pause, Play, RotateCcw, Timer } from 'lucide-react';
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

export interface SharedWorkshopTimerProps extends BaseProps<HTMLDivElement> {
  /** Initial countdown duration in seconds (defaults to `300` = 5 minutes). */
  initialSeconds?: number;
  /** Controlled running state. */
  running?: boolean;
  /** Initial uncontrolled running state (defaults to `false`). */
  defaultRunning?: boolean;
  /** Callback when running state toggles. */
  onRunningChange?: (running: boolean) => void;
  /** Controlled ambient music toggle state. */
  musicEnabled?: boolean;
  /** Initial uncontrolled ambient music toggle state (defaults to `false`). */
  defaultMusicEnabled?: boolean;
  /** Callback when ambient music toggles. */
  onMusicChange?: (enabled: boolean) => void;
  /** Callback fired when countdown reaches zero. */
  onComplete?: () => void;
  /** Disables timer controls. */
  disabled?: boolean;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('shared-workshop-timer');

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function SharedWorkshopTimerInner({
  initialSeconds = 300,
  running,
  defaultRunning = false,
  onRunningChange,
  musicEnabled,
  defaultMusicEnabled = false,
  onMusicChange,
  onComplete,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: SharedWorkshopTimerProps) {
  const override = useComponentOverride('SharedWorkshopTimer');
  const headingId = useId();

  const [secondsLeft, setSecondsLeft] = useState<number>(Math.max(0, initialSeconds));
  const [isRunning, setIsRunning] = useControllableState<boolean>({
    value: running,
    defaultValue: defaultRunning,
    onChange: onRunningChange,
  });
  const [isMusicOn, setIsMusicOn] = useControllableState<boolean>({
    value: musicEnabled,
    defaultValue: defaultMusicEnabled,
    onChange: onMusicChange,
  });

  useEffect(() => {
    if (!isRunning || disabled) {
      return;
    }
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [disabled, isRunning, onComplete, setIsRunning]);

  const handleToggleRun = useCallback(() => {
    if (disabled) {
      return;
    }
    if (secondsLeft === 0 && !isRunning) {
      setSecondsLeft(Math.max(60, initialSeconds));
    }
    setIsRunning(!isRunning);
  }, [disabled, initialSeconds, isRunning, secondsLeft, setIsRunning]);

  const handleAddSeconds = useCallback(
    (delta: number) => {
      if (disabled) {
        return;
      }
      setSecondsLeft((prev) => prev + delta);
    },
    [disabled]
  );

  const handleReset = useCallback(() => {
    if (disabled) {
      return;
    }
    setIsRunning(false);
    setSecondsLeft(Math.max(0, initialSeconds));
  }, [disabled, initialSeconds, setIsRunning]);

  const merged = mergeProps({
    themeTarget: themeProps('SharedWorkshopTimer', {
      running: isRunning,
      music: isMusicOn,
      finished: secondsLeft === 0,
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            <Timer className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Shared Workshop Timer
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {isRunning ? 'Synced countdown active' : secondsLeft === 0 ? 'Time up' : 'Ready to start'}
            </p>
          </div>
        </div>

        <div
          data-testid="timer-readout"
          className="prism-crystal px-4 py-1.5 rounded-full text-lg font-mono font-bold tabular-nums border"
          style={{
            borderColor:
              secondsLeft <= 30 && secondsLeft > 0
                ? 'var(--prism-warning-main)'
                : 'var(--prism-primary-main)',
            color: 'var(--prism-text-primary)',
          }}
        >
          {formatClock(secondsLeft)}
        </div>
      </div>

      <div
        className="prism-well rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 border"
        style={STYLE_BORDER_DIVIDER}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={disabled}
            data-testid="timer-toggle-btn"
            onClick={handleToggleRun}
            className="prism-btn-primary prism-focus-ring h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isRunning ? (
              <Pause aria-hidden="true" className="w-3.5 h-3.5" />
            ) : (
              <Play aria-hidden="true" className="w-3.5 h-3.5" />
            )}
            <span>{isRunning ? 'Pause' : 'Start'}</span>
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => handleAddSeconds(60)}
            className="prism-btn-secondary prism-focus-ring h-8 px-2.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            +1m
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => handleAddSeconds(300)}
            className="prism-btn-secondary prism-focus-ring h-8 px-2.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            +5m
          </button>

          <button
            type="button"
            disabled={disabled}
            aria-label="Reset timer"
            onClick={handleReset}
            className="prism-btn-secondary prism-focus-ring h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <button
          type="button"
          disabled={disabled}
          aria-pressed={isMusicOn}
          data-testid="timer-music-btn"
          onClick={() => setIsMusicOn(!isMusicOn)}
          className={cx(
            'prism-focus-ring h-8 px-3 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
            isMusicOn ? 'prism-crystal' : 'border-transparent'
          )}
          style={{
            color: isMusicOn ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
            borderColor: isMusicOn ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
          }}
        >
          <Music aria-hidden="true" className="w-3.5 h-3.5" />
          <span>{isMusicOn ? 'Ambient On' : 'Ambient Off'}</span>
        </button>
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {secondsLeft === 0
          ? 'Workshop timer finished.'
          : `${formatClock(secondsLeft)} remaining · Ambient music ${isMusicOn ? 'on' : 'off'}`}
      </div>
    </div>
  );
}

export const SharedWorkshopTimer = /*#__PURE__*/ memoWithDisplayName(
  SharedWorkshopTimerInner,
  'SharedWorkshopTimer'
);
