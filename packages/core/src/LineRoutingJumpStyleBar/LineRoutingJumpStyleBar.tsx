'use client';

import { useState } from 'react';
import { CornerDownRight, Magnet, Minus, Spline, Waypoints } from 'lucide-react';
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

export type ConnectorRoutingMode = 'straight' | 'curved' | 'orthogonal';
export type LineJumpStyle = 'none' | 'arc' | 'gap';

export interface LineRoutingJumpState {
  routing: ConnectorRoutingMode;
  jumpStyle: LineJumpStyle;
  magneticSnap: boolean;
}

type LineRoutingJumpStyleBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange' | 'defaultValue'>;

export interface LineRoutingJumpStyleBarProps extends LineRoutingJumpStyleBarBaseProps {
  /** Initial connector routing, jump style, and magnetic port snapping settings. */
  defaultValue?: Partial<LineRoutingJumpState>;
  /** Disables all connector toolbar controls. */
  disabled?: boolean;
  /** Fired whenever routing mode, jump style, or magnetic snapping changes. */
  onChange?: (state: LineRoutingJumpState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('line-routing-jump-style-bar');

const ROUTING_OPTIONS: ReadonlyArray<{ id: ConnectorRoutingMode; label: string }> = [
  { id: 'straight', label: 'Straight' },
  { id: 'curved', label: 'Curved' },
  { id: 'orthogonal', label: 'Orthogonal' },
];

const JUMP_OPTIONS: ReadonlyArray<{ id: LineJumpStyle; label: string }> = [
  { id: 'none', label: 'No Jump' },
  { id: 'arc', label: 'Arc Jump' },
  { id: 'gap', label: 'Gap Jump' },
];

function renderRoutingIcon(mode: ConnectorRoutingMode) {
  const cls = 'w-3.5 h-3.5 block shrink-0 prism-contain-box';
  switch (mode) {
    case 'straight':
      return <Minus className={cls} aria-hidden="true" />;
    case 'curved':
      return <Spline className={cls} aria-hidden="true" />;
    case 'orthogonal':
      return <CornerDownRight className={cls} aria-hidden="true" />;
  }
}

function LineRoutingJumpStyleBarInner({
  defaultValue,
  disabled = false,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: LineRoutingJumpStyleBarProps) {
  const override = useComponentOverride('LineRoutingJumpStyleBar');
  const [state, setState] = useState<LineRoutingJumpState>(() => ({
    routing: defaultValue?.routing ?? 'orthogonal',
    jumpStyle: defaultValue?.jumpStyle ?? 'arc',
    magneticSnap: defaultValue?.magneticSnap ?? true,
  }));

  const commit = (next: LineRoutingJumpState) => {
    setState(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('LineRoutingJumpStyleBar', {
      routing: state.routing,
      jumpStyle: state.jumpStyle,
      disabled,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3 flex flex-wrap items-center gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center gap-1.5 shrink-0">
        <Waypoints className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider leading-none" style={STYLE_TEXT_SECONDARY}>
          Connector
        </span>
      </div>

      <div
        role="group"
        aria-label="Connector routing mode"
        className="prism-chip rounded-xl p-1 inline-flex items-center gap-1 border"
        style={STYLE_BORDER_DIVIDER}
      >
        {ROUTING_OPTIONS.map((opt) => {
          const active = state.routing === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={disabled}
              aria-pressed={active}
              onClick={() => commit({ ...state, routing: opt.id })}
              className="h-7 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
              style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
            >
              {renderRoutingIcon(opt.id)}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="group"
        aria-label="Line jump style"
        className="prism-chip rounded-xl p-1 inline-flex items-center gap-1 border"
        style={STYLE_BORDER_DIVIDER}
      >
        {JUMP_OPTIONS.map((opt) => {
          const active = state.jumpStyle === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={disabled}
              aria-pressed={active}
              onClick={() => commit({ ...state, jumpStyle: opt.id })}
              className="h-7 px-2.5 rounded-lg text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
              style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={disabled}
        aria-pressed={state.magneticSnap}
        onClick={() => commit({ ...state, magneticSnap: !state.magneticSnap })}
        className="prism-chip h-8 px-3 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
        style={state.magneticSnap ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
      >
        <Magnet className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
        <span>Magnetic Ports</span>
      </button>
    </div>
  );
}

export const LineRoutingJumpStyleBar = /*#__PURE__*/ memoWithDisplayName(
  LineRoutingJumpStyleBarInner,
  'LineRoutingJumpStyleBar'
);
