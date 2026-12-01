'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, Columns3, Magnet, Plus, Rows3, X } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BG_ERROR,
  STYLE_BG_INFO,
  STYLE_BG_PRIMARY,
  STYLE_BG_SECONDARY,
  STYLE_BG_SUCCESS,
  STYLE_BG_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SwimlaneOrientation = 'horizontal' | 'vertical';
export type SwimlaneTone = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';

export interface SwimlaneItem {
  id: string;
  label: string;
  tone: SwimlaneTone;
}

export interface SwimlanePoolState {
  orientation: SwimlaneOrientation;
  magnetize: boolean;
  headerTone: SwimlaneTone;
  lanes: ReadonlyArray<SwimlaneItem>;
}

type SwimlanePoolConfiguratorBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange' | 'defaultValue'>;

export interface SwimlanePoolConfiguratorProps extends SwimlanePoolConfiguratorBaseProps {
  /** Initial swimlane pool configuration. */
  defaultValue?: Partial<SwimlanePoolState>;
  /** Fired whenever lanes, orientation, tones, or magnetize setting changes. */
  onChange?: (state: SwimlanePoolState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('swimlane-pool-configurator');

const TONES: ReadonlyArray<SwimlaneTone> = ['primary', 'secondary', 'info', 'success', 'warning', 'error'];

const DEFAULT_LANES: ReadonlyArray<SwimlaneItem> = [
  { id: 'lane-1', label: 'Customer', tone: 'primary' },
  { id: 'lane-2', label: 'Fulfillment', tone: 'info' },
  { id: 'lane-3', label: 'Billing', tone: 'success' },
];

function toneBgStyle(tone: SwimlaneTone) {
  switch (tone) {
    case 'primary':
      return STYLE_BG_PRIMARY;
    case 'secondary':
      return STYLE_BG_SECONDARY;
    case 'info':
      return STYLE_BG_INFO;
    case 'success':
      return STYLE_BG_SUCCESS;
    case 'warning':
      return STYLE_BG_WARNING;
    case 'error':
      return STYLE_BG_ERROR;
  }
}

function SwimlanePoolConfiguratorInner({
  defaultValue,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SwimlanePoolConfiguratorProps) {
  const override = useComponentOverride('SwimlanePoolConfigurator');
  const [state, setState] = useState<SwimlanePoolState>(() => ({
    orientation: defaultValue?.orientation ?? 'horizontal',
    magnetize: defaultValue?.magnetize ?? true,
    headerTone: defaultValue?.headerTone ?? 'primary',
    lanes: defaultValue?.lanes ? defaultValue.lanes.map((l) => ({ ...l })) : DEFAULT_LANES.map((l) => ({ ...l })),
  }));
  const [nextSeq, setNextSeq] = useState<number>(4);

  const commit = (next: SwimlanePoolState) => {
    setState(next);
    onChange?.(next);
  };

  const addLane = () => {
    const tone = TONES[state.lanes.length % TONES.length] ?? 'primary';
    const newLane: SwimlaneItem = {
      id: `lane-${nextSeq}`,
      label: `Lane ${state.lanes.length + 1}`,
      tone,
    };
    setNextSeq((n) => n + 1);
    commit({ ...state, lanes: [...state.lanes, newLane] });
  };

  const removeLane = (id: string) => {
    if (state.lanes.length <= 1) return;
    commit({ ...state, lanes: state.lanes.filter((lane) => lane.id !== id) });
  };

  const moveLane = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= state.lanes.length) return;
    const nextLanes = [...state.lanes];
    const [moved] = nextLanes.splice(index, 1);
    if (!moved) return;
    nextLanes.splice(target, 0, moved);
    commit({ ...state, lanes: nextLanes });
  };

  const updateLaneTone = (id: string, tone: SwimlaneTone) => {
    commit({
      ...state,
      lanes: state.lanes.map((lane) => (lane.id === id ? { ...lane, tone } : lane)),
    });
  };

  const merged = mergeProps({
    themeTarget: themeProps('SwimlanePoolConfigurator', {
      orientation: state.orientation,
      laneCount: state.lanes.length,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-md'),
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
          <Rows3 className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_PRIMARY}>
            Swimlane Pool
          </span>
        </div>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {state.lanes.length} lanes
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Swimlane orientation"
          className="prism-chip p-1 rounded-xl border inline-flex items-center gap-1"
          style={STYLE_BORDER_DIVIDER}
        >
          <button
            type="button"
            aria-pressed={state.orientation === 'horizontal'}
            onClick={() => commit({ ...state, orientation: 'horizontal' })}
            className="h-7 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={state.orientation === 'horizontal' ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
          >
            <Rows3 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Horizontal</span>
          </button>
          <button
            type="button"
            aria-pressed={state.orientation === 'vertical'}
            onClick={() => commit({ ...state, orientation: 'vertical' })}
            className="h-7 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={state.orientation === 'vertical' ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
          >
            <Columns3 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Vertical</span>
          </button>
        </div>

        <button
          type="button"
          aria-pressed={state.magnetize}
          onClick={() => commit({ ...state, magnetize: !state.magnetize })}
          className="prism-chip h-8 px-2.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
          style={state.magnetize ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
        >
          <Magnet className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Magnetize</span>
        </button>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1 border-t" style={STYLE_BORDER_DIVIDER}>
        <span className="text-xs font-medium" style={STYLE_TEXT_SECONDARY}>
          Header Tone
        </span>
        <div role="group" aria-label="Pool header tone" className="flex items-center gap-1.5">
          {TONES.map((tone) => {
            const active = state.headerTone === tone;
            return (
              <button
                key={tone}
                type="button"
                aria-label={`Header tone ${tone}`}
                aria-pressed={active}
                onClick={() => commit({ ...state, headerTone: tone })}
                className={cx(
                  'w-5 h-5 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2',
                  active && 'ring-2 ring-offset-1'
                )}
                style={toneBgStyle(tone)}
              />
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 pt-1 border-t" style={STYLE_BORDER_DIVIDER}>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Lanes
          </span>
          <button
            type="button"
            onClick={addLane}
            className="prism-chip h-7 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_BORDER_DIVIDER}
          >
            <Plus className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Add Lane</span>
          </button>
        </div>

        <div role="list" aria-label="Swimlanes" className="flex flex-col gap-1.5">
          {state.lanes.map((lane, index) => (
            <div
              key={lane.id}
              role="listitem"
              className="prism-chip rounded-xl px-2.5 py-1.5 border flex items-center gap-2"
              style={STYLE_BORDER_DIVIDER}
            >
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={toneBgStyle(lane.tone)} aria-hidden="true" />
              <span className="text-xs font-medium flex-1 truncate" style={STYLE_TEXT_PRIMARY}>
                {lane.label}
              </span>
              <select
                aria-label={`Tone for ${lane.label}`}
                value={lane.tone}
                onChange={(e) => updateLaneTone(lane.id, e.target.value as SwimlaneTone)}
                className="bg-transparent text-[11px] capitalize cursor-pointer focus-visible:outline-none"
                style={STYLE_TEXT_SECONDARY}
              >
                {TONES.map((tone) => (
                  <option key={tone} value={tone}>
                    {tone}
                  </option>
                ))}
              </select>
              <button
                type="button"
                aria-label={`Move ${lane.label} up`}
                disabled={index === 0}
                onClick={() => moveLane(index, -1)}
                className="w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2"
                style={STYLE_TEXT_SECONDARY}
              >
                <ArrowUp className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={`Move ${lane.label} down`}
                disabled={index === state.lanes.length - 1}
                onClick={() => moveLane(index, 1)}
                className="w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2"
                style={STYLE_TEXT_SECONDARY}
              >
                <ArrowDown className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={`Remove ${lane.label}`}
                disabled={state.lanes.length <= 1}
                onClick={() => removeLane(lane.id)}
                className="w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2"
                style={STYLE_TEXT_SECONDARY}
              >
                <X className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const SwimlanePoolConfigurator = /*#__PURE__*/ memoWithDisplayName(
  SwimlanePoolConfiguratorInner,
  'SwimlanePoolConfigurator'
);
