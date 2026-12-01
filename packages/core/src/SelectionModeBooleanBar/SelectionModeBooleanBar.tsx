'use client';

import { useState } from 'react';
import { Layers } from 'lucide-react';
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

export type SelectionBooleanMode = 'new' | 'add' | 'subtract' | 'intersect';

export interface SelectionModeBooleanState {
  mode: SelectionBooleanMode;
  featherPx: number;
  antiAlias: boolean;
  tolerance: number;
}

type SelectionModeBooleanBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange' | 'defaultValue'>;

export interface SelectionModeBooleanBarProps extends SelectionModeBooleanBarBaseProps {
  /** Initial selection boolean bar state. */
  defaultValue?: Partial<SelectionModeBooleanState>;
  /** Disables all controls in the selection bar. */
  disabled?: boolean;
  /** Fired whenever mode, feather, anti-alias, or tolerance changes. */
  onChange?: (state: SelectionModeBooleanState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('selection-mode-boolean-bar');

const DEFAULT_STATE: SelectionModeBooleanState = {
  mode: 'new',
  featherPx: 0,
  antiAlias: true,
  tolerance: 32,
};

interface ModeOption {
  id: SelectionBooleanMode;
  label: string;
}

const MODE_OPTIONS: ReadonlyArray<ModeOption> = [
  { id: 'new', label: 'New selection' },
  { id: 'add', label: 'Add to selection' },
  { id: 'subtract', label: 'Subtract from selection' },
  { id: 'intersect', label: 'Intersect selection' },
];

function clampNumber(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) {
    return min;
  }
  return Math.min(max, Math.max(min, value));
}

function renderModeIcon(mode: SelectionBooleanMode) {
  const svgClass = 'w-3.5 h-3.5 block shrink-0 prism-contain-box';
  switch (mode) {
    case 'new':
      return (
        <svg viewBox="0 0 16 16" className={svgClass} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="3" width="10" height="10" rx="1.5" fill="currentColor" fillOpacity="0.25" />
        </svg>
      );
    case 'add':
      return (
        <svg viewBox="0 0 16 16" className={svgClass} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.25" />
          <rect x="6" y="6" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.25" />
        </svg>
      );
    case 'subtract':
      return (
        <svg viewBox="0 0 16 16" className={svgClass} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.25" />
          <rect x="6" y="6" width="8" height="8" rx="1" strokeDasharray="2 1.5" />
        </svg>
      );
    case 'intersect':
      return (
        <svg viewBox="0 0 16 16" className={svgClass} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" rx="1" />
          <rect x="6" y="6" width="8" height="8" rx="1" />
          <rect x="6" y="6" width="4" height="4" fill="currentColor" />
        </svg>
      );
  }
}

function SelectionModeBooleanBarInner({
  defaultValue,
  disabled = false,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SelectionModeBooleanBarProps) {
  const override = useComponentOverride('SelectionModeBooleanBar');
  const [state, setState] = useState<SelectionModeBooleanState>(() => ({
    mode: defaultValue?.mode ?? DEFAULT_STATE.mode,
    featherPx: clampNumber(defaultValue?.featherPx ?? DEFAULT_STATE.featherPx, 0, 250),
    antiAlias: defaultValue?.antiAlias ?? DEFAULT_STATE.antiAlias,
    tolerance: clampNumber(defaultValue?.tolerance ?? DEFAULT_STATE.tolerance, 0, 255),
  }));

  const commit = (next: SelectionModeBooleanState) => {
    setState(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('SelectionModeBooleanBar', { mode: state.mode, disabled }),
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
        <Layers className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider leading-none" style={STYLE_TEXT_SECONDARY}>
          Selection
        </span>
      </div>

      <div
        role="group"
        aria-label="Selection boolean mode"
        className="prism-chip rounded-xl p-1 inline-flex items-center gap-1 border"
        style={STYLE_BORDER_DIVIDER}
      >
        {MODE_OPTIONS.map((opt) => {
          const active = state.mode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={disabled}
              aria-label={opt.label}
              aria-pressed={active}
              title={opt.label}
              onClick={() => commit({ ...state, mode: opt.id })}
              className="h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
              style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
            >
              {renderModeIcon(opt.id)}
              <span className="capitalize leading-none">{opt.id}</span>
            </button>
          );
        })}
      </div>

      <label
        className="prism-chip h-8 rounded-xl px-2.5 inline-flex items-center gap-1.5 text-xs border"
        style={STYLE_BORDER_DIVIDER}
      >
        <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
          Feather
        </span>
        <input
          type="number"
          aria-label="Feather radius in pixels"
          min={0}
          max={250}
          disabled={disabled}
          value={state.featherPx}
          onChange={(e) => commit({ ...state, featherPx: clampNumber(Number(e.target.value), 0, 250) })}
          className="w-12 bg-transparent font-mono text-xs text-right focus-visible:outline-none"
          style={STYLE_TEXT_PRIMARY}
        />
        <span className="font-mono text-[11px]" style={STYLE_TEXT_SECONDARY}>
          px
        </span>
      </label>

      <label
        className="prism-chip h-8 rounded-xl px-2.5 inline-flex items-center gap-1.5 text-xs border cursor-pointer"
        style={STYLE_BORDER_DIVIDER}
      >
        <input
          type="checkbox"
          aria-label="Anti-alias edges"
          disabled={disabled}
          checked={state.antiAlias}
          onChange={(e) => commit({ ...state, antiAlias: e.target.checked })}
          className="cursor-pointer disabled:cursor-not-allowed"
        />
        <span className="font-medium select-none" style={STYLE_TEXT_PRIMARY}>
          Anti-Alias
        </span>
      </label>

      <label
        className="prism-chip h-8 rounded-xl px-2.5 inline-flex items-center gap-1.5 text-xs border"
        style={STYLE_BORDER_DIVIDER}
      >
        <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
          Tolerance
        </span>
        <input
          type="number"
          aria-label="Selection tolerance"
          min={0}
          max={255}
          disabled={disabled}
          value={state.tolerance}
          onChange={(e) => commit({ ...state, tolerance: clampNumber(Number(e.target.value), 0, 255) })}
          className="w-12 bg-transparent font-mono text-xs text-right focus-visible:outline-none"
          style={STYLE_TEXT_PRIMARY}
        />
      </label>
    </div>
  );
}

export const SelectionModeBooleanBar = /*#__PURE__*/ memoWithDisplayName(
  SelectionModeBooleanBarInner,
  'SelectionModeBooleanBar'
);
