'use client';

import { useState } from 'react';
import { CalendarClock, Radio } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BG_SUCCESS,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type RelativeTimePreset = '15m' | '1h' | '1d' | '1w' | 'custom';

export interface TimeframeSelection {
  preset: RelativeTimePreset;
  from: string;
  to: string;
  liveTail: boolean;
}

type GlobalTimeframePickerBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface GlobalTimeframePickerProps extends GlobalTimeframePickerBaseProps {
  /** Initial preset selection. */
  defaultPreset?: RelativeTimePreset;
  /** Initial custom start ISO/datetime string. */
  defaultFrom?: string;
  /** Initial custom end ISO/datetime string. */
  defaultTo?: string;
  /** Initial live-tail auto-refresh state. */
  defaultLiveTail?: boolean;
  /** Callback fired whenever preset, custom range, or live-tail state changes. */
  onChange?: (selection: TimeframeSelection) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('global-timeframe-picker');

const PRESETS: ReadonlyArray<{ id: Exclude<RelativeTimePreset, 'custom'>; label: string }> = [
  { id: '15m', label: 'Past 15m' },
  { id: '1h', label: 'Past 1h' },
  { id: '1d', label: 'Past 1d' },
  { id: '1w', label: 'Past 1w' },
];

function GlobalTimeframePickerInner({
  defaultPreset = '1h',
  defaultFrom = '2026-11-30T18:00',
  defaultTo = '2026-11-30T19:00',
  defaultLiveTail = false,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: GlobalTimeframePickerProps) {
  const override = useComponentOverride('GlobalTimeframePicker');
  const [preset, setPreset] = useState<RelativeTimePreset>(defaultPreset);
  const [from, setFrom] = useState<string>(defaultFrom);
  const [to, setTo] = useState<string>(defaultTo);
  const [liveTail, setLiveTail] = useState<boolean>(defaultLiveTail);

  const emit = (next: TimeframeSelection) => {
    onChange?.(next);
  };

  const selectPreset = (nextPreset: RelativeTimePreset) => {
    setPreset(nextPreset);
    emit({ preset: nextPreset, from, to, liveTail });
  };

  const toggleLive = () => {
    const nextLive = !liveTail;
    setLiveTail(nextLive);
    emit({ preset, from, to, liveTail: nextLive });
  };

  const merged = mergeProps({
    themeTarget: themeProps('GlobalTimeframePicker', { preset, liveTail }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3.5 sm:p-4 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Relative timeframe presets">
          <CalendarClock className="w-4 h-4 mr-1" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          {PRESETS.map((item) => {
            const active = preset === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => selectPreset(item.id)}
                className="prism-chip px-2.5 py-1 text-xs font-medium rounded-lg cursor-pointer"
                style={active ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={preset === 'custom'}
            onClick={() => selectPreset('custom')}
            className="prism-chip px-2.5 py-1 text-xs font-medium rounded-lg cursor-pointer"
            style={preset === 'custom' ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
          >
            Custom
          </button>
        </div>

        <button
          type="button"
          aria-pressed={liveTail}
          onClick={toggleLive}
          className="prism-chip px-3 py-1 text-xs font-semibold rounded-lg cursor-pointer flex items-center gap-1.5"
          style={liveTail ? STYLE_SUCCESS_MAIN : STYLE_TEXT_SECONDARY}
        >
          <span
            className={cx('w-2 h-2 rounded-full', liveTail && 'animate-pulse')}
            style={liveTail ? STYLE_BG_SUCCESS : STYLE_BORDER_DIVIDER}
            aria-hidden="true"
          />
          <Radio className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{liveTail ? 'Live Tail ON' : 'Live Tail'}</span>
        </button>
      </div>

      {preset === 'custom' ? (
        <div className="prism-well rounded-xl p-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label className="flex flex-col gap-1">
            <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
              From (UTC)
            </span>
            <input
              type="datetime-local"
              aria-label="Start date and time"
              value={from}
              onChange={(e) => {
                const nextFrom = e.target.value;
                setFrom(nextFrom);
                emit({ preset: 'custom', from: nextFrom, to, liveTail });
              }}
              className="prism-input rounded-lg px-2.5 py-1.5 text-xs font-mono border"
              style={STYLE_BORDER_DIVIDER}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
              To (UTC)
            </span>
            <input
              type="datetime-local"
              aria-label="End date and time"
              value={to}
              onChange={(e) => {
                const nextTo = e.target.value;
                setTo(nextTo);
                emit({ preset: 'custom', from, to: nextTo, liveTail });
              }}
              className="prism-input rounded-lg px-2.5 py-1.5 text-xs font-mono border"
              style={STYLE_BORDER_DIVIDER}
            />
          </label>
        </div>
      ) : (
        <div className="text-xs flex items-center justify-between px-1" style={STYLE_TEXT_SECONDARY}>
          <span>
            Active window: <strong style={STYLE_TEXT_PRIMARY}>Past {preset}</strong>
          </span>
          <span>{liveTail ? 'Auto-refreshing every 5s' : 'Paused snapshot'}</span>
        </div>
      )}
    </div>
  );
}

export const GlobalTimeframePicker = /*#__PURE__*/ memoWithDisplayName(
  GlobalTimeframePickerInner,
  'GlobalTimeframePicker'
);
