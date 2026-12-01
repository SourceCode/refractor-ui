'use client';

import { useState } from 'react';
import { PenLine } from 'lucide-react';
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

export type StrokeCapStyle = 'butt' | 'round' | 'square';
export type StrokeJoinStyle = 'miter' | 'bevel' | 'round';
export type StrokeEndpointStyle = 'none' | 'arrow' | 'triangle' | 'circle' | 'diamond' | 'bar';

export interface StrokeDashEndpointState {
  weight: number;
  cap: StrokeCapStyle;
  join: StrokeJoinStyle;
  dashPattern: string;
  startArrow: StrokeEndpointStyle;
  endArrow: StrokeEndpointStyle;
}

type StrokeDashEndpointConfiguratorBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange' | 'defaultValue'>;

export interface StrokeDashEndpointConfiguratorProps extends StrokeDashEndpointConfiguratorBaseProps {
  /** Initial stroke, dash, and endpoint settings. */
  defaultValue?: Partial<StrokeDashEndpointState>;
  /** Fired whenever any stroke property changes. */
  onChange?: (state: StrokeDashEndpointState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('stroke-dash-endpoint-configurator');

const DEFAULT_STATE: StrokeDashEndpointState = {
  weight: 2,
  cap: 'round',
  join: 'round',
  dashPattern: '6, 4',
  startArrow: 'none',
  endArrow: 'arrow',
};

const CAP_OPTIONS: ReadonlyArray<StrokeCapStyle> = ['butt', 'round', 'square'];
const JOIN_OPTIONS: ReadonlyArray<StrokeJoinStyle> = ['miter', 'bevel', 'round'];
const ENDPOINT_OPTIONS: ReadonlyArray<StrokeEndpointStyle> = [
  'none',
  'arrow',
  'triangle',
  'circle',
  'diamond',
  'bar',
];

function sanitizeDashArray(raw: string): string {
  const tokens = raw
    .split(/[\s,]+/)
    .map((part) => Number(part.trim()))
    .filter((n) => Number.isFinite(n) && n >= 0);
  return tokens.join(' ');
}

function StrokeDashEndpointConfiguratorInner({
  defaultValue,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: StrokeDashEndpointConfiguratorProps) {
  const override = useComponentOverride('StrokeDashEndpointConfigurator');
  const [state, setState] = useState<StrokeDashEndpointState>(() => ({
    ...DEFAULT_STATE,
    ...defaultValue,
  }));

  const commit = (next: StrokeDashEndpointState) => {
    setState(next);
    onChange?.(next);
  };

  const dashArray = sanitizeDashArray(state.dashPattern);

  const merged = mergeProps({
    themeTarget: themeProps('StrokeDashEndpointConfigurator', { cap: state.cap, join: state.join }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-sm'),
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
          <PenLine className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_PRIMARY}>
            Stroke &amp; Endpoints
          </span>
        </div>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {state.weight}px · {state.cap}
        </span>
      </div>

      <div className="prism-chip rounded-xl p-2 border" style={STYLE_BORDER_DIVIDER}>
        <svg
          viewBox="0 0 220 32"
          className="w-full h-8 block prism-contain-box"
          role="img"
          aria-label="Live stroke preview"
        >
          <polyline
            points="20,22 90,10 150,22 200,16"
            fill="none"
            stroke="var(--prism-primary-main)"
            strokeWidth={Math.min(8, Math.max(1, state.weight))}
            strokeLinecap={state.cap}
            strokeLinejoin={state.join}
            strokeDasharray={dashArray || undefined}
          />
          {state.startArrow !== 'none' && (
            <circle cx="20" cy="22" r="4" fill="var(--prism-primary-main)" />
          )}
          {state.endArrow !== 'none' && (
            <polygon points="200,16 190,11 190,21" fill="var(--prism-primary-main)" />
          )}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
            Line Weight (px)
          </span>
          <input
            type="number"
            aria-label="Stroke line weight"
            min={0.5}
            max={64}
            step={0.5}
            value={state.weight}
            onChange={(e) => {
              const num = Number(e.target.value);
              commit({ ...state, weight: Number.isFinite(num) ? Math.min(64, Math.max(0.5, num)) : 1 });
            }}
            className="prism-chip h-8 px-2.5 rounded-xl font-mono text-xs border focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_BORDER_DIVIDER}
          />
        </label>

        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
            Dash / Gap Pattern
          </span>
          <input
            type="text"
            aria-label="Custom dash and gap pattern"
            placeholder="e.g. 8, 4"
            value={state.dashPattern}
            onChange={(e) => commit({ ...state, dashPattern: e.target.value })}
            className="prism-chip h-8 px-2.5 rounded-xl font-mono text-xs border focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_BORDER_DIVIDER}
          />
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium" style={STYLE_TEXT_SECONDARY}>
          Cap Style
        </span>
        <div role="group" aria-label="Stroke cap style" className="grid grid-cols-3 gap-1.5">
          {CAP_OPTIONS.map((cap) => {
            const active = state.cap === cap;
            return (
              <button
                key={cap}
                type="button"
                aria-pressed={active}
                onClick={() => commit({ ...state, cap })}
                className="prism-chip h-7 rounded-lg text-xs font-medium capitalize border cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                style={active ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
              >
                {cap}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium" style={STYLE_TEXT_SECONDARY}>
          Corner Join
        </span>
        <div role="group" aria-label="Stroke corner join" className="grid grid-cols-3 gap-1.5">
          {JOIN_OPTIONS.map((join) => {
            const active = state.join === join;
            return (
              <button
                key={join}
                type="button"
                aria-pressed={active}
                onClick={() => commit({ ...state, join })}
                className="prism-chip h-7 rounded-lg text-xs font-medium capitalize border cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                style={active ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
              >
                {join}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-1 border-t" style={STYLE_BORDER_DIVIDER}>
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
            Start Arrowhead
          </span>
          <select
            aria-label="Start arrowhead"
            value={state.startArrow}
            onChange={(e) => commit({ ...state, startArrow: e.target.value as StrokeEndpointStyle })}
            className="prism-chip h-8 px-2 rounded-xl text-xs capitalize border cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_BORDER_DIVIDER}
          >
            {ENDPOINT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
            End Arrowhead
          </span>
          <select
            aria-label="End arrowhead"
            value={state.endArrow}
            onChange={(e) => commit({ ...state, endArrow: e.target.value as StrokeEndpointStyle })}
            className="prism-chip h-8 px-2 rounded-xl text-xs capitalize border cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_BORDER_DIVIDER}
          >
            {ENDPOINT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

export const StrokeDashEndpointConfigurator = /*#__PURE__*/ memoWithDisplayName(
  StrokeDashEndpointConfiguratorInner,
  'StrokeDashEndpointConfigurator'
);
