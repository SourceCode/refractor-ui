'use client';

import { useState } from 'react';
import { Grid3x3, Link2, Link2Off, MoveDiagonal2, RotateCw } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BG_DIVIDER,
  STYLE_BG_PRIMARY,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type TransformPivotPoint =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'middle-left'
  | 'center'
  | 'middle-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type WarpGridPreset = 'none' | 'arc' | 'flag' | 'bulge' | 'fisheye' | 'mesh-3x3';

export interface FreeTransformWarpState {
  pivot: TransformPivotPoint;
  width: number;
  height: number;
  lockAspectRatio: boolean;
  rotation: number;
  skewEnabled: boolean;
  perspectiveEnabled: boolean;
  warpPreset: WarpGridPreset;
}

type FreeTransformWarpGridBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange' | 'defaultValue'>;

export interface FreeTransformWarpGridBarProps extends FreeTransformWarpGridBarBaseProps {
  /** Initial transform and warp grid state. */
  defaultValue?: Partial<FreeTransformWarpState>;
  /** Fired whenever pivot, dimensions, rotation, skew/perspective, or warp preset changes. */
  onChange?: (state: FreeTransformWarpState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('free-transform-warp-grid-bar');

const DEFAULT_STATE: FreeTransformWarpState = {
  pivot: 'center',
  width: 640,
  height: 480,
  lockAspectRatio: true,
  rotation: 0,
  skewEnabled: false,
  perspectiveEnabled: false,
  warpPreset: 'none',
};

const PIVOT_POINTS: ReadonlyArray<TransformPivotPoint> = [
  'top-left',
  'top-center',
  'top-right',
  'middle-left',
  'center',
  'middle-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

const WARP_PRESETS: ReadonlyArray<{ id: WarpGridPreset; label: string }> = [
  { id: 'none', label: 'No Warp' },
  { id: 'arc', label: 'Arc' },
  { id: 'flag', label: 'Flag' },
  { id: 'bulge', label: 'Bulge' },
  { id: 'fisheye', label: 'Fisheye' },
  { id: 'mesh-3x3', label: '3x3 Bezier Mesh' },
];

function FreeTransformWarpGridBarInner({
  defaultValue,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: FreeTransformWarpGridBarProps) {
  const override = useComponentOverride('FreeTransformWarpGridBar');
  const [state, setState] = useState<FreeTransformWarpState>(() => ({
    ...DEFAULT_STATE,
    ...defaultValue,
  }));

  const commit = (next: FreeTransformWarpState) => {
    setState(next);
    onChange?.(next);
  };

  const handleWidthChange = (raw: number) => {
    const nextW = Math.max(1, Number.isFinite(raw) ? raw : 1);
    if (state.lockAspectRatio && state.width > 0) {
      const ratio = state.height / state.width;
      commit({ ...state, width: nextW, height: Math.max(1, Math.round(nextW * ratio)) });
      return;
    }
    commit({ ...state, width: nextW });
  };

  const handleHeightChange = (raw: number) => {
    const nextH = Math.max(1, Number.isFinite(raw) ? raw : 1);
    if (state.lockAspectRatio && state.height > 0) {
      const ratio = state.width / state.height;
      commit({ ...state, height: nextH, width: Math.max(1, Math.round(nextH * ratio)) });
      return;
    }
    commit({ ...state, height: nextH });
  };

  const merged = mergeProps({
    themeTarget: themeProps('FreeTransformWarpGridBar', { pivot: state.pivot, warpPreset: state.warpPreset }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3 flex flex-wrap items-center gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center gap-2 shrink-0">
        <div
          role="group"
          aria-label="9-dot pivot point selector"
          className="prism-chip p-1.5 rounded-xl border grid grid-cols-3 gap-1"
          style={STYLE_BORDER_DIVIDER}
        >
          {PIVOT_POINTS.map((point) => {
            const active = state.pivot === point;
            return (
              <button
                key={point}
                type="button"
                aria-label={`Pivot ${point}`}
                aria-pressed={active}
                onClick={() => commit({ ...state, pivot: point })}
                className="w-2.5 h-2.5 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                style={active ? STYLE_BG_PRIMARY : STYLE_BG_DIVIDER}
              />
            );
          })}
        </div>
      </div>

      <div className="inline-flex items-center gap-1.5">
        <label className="prism-chip h-8 px-2.5 rounded-xl border inline-flex items-center gap-1 text-xs" style={STYLE_BORDER_DIVIDER}>
          <span className="font-mono font-semibold" style={STYLE_TEXT_SECONDARY}>
            W
          </span>
          <input
            type="number"
            aria-label="Transform width"
            min={1}
            value={state.width}
            onChange={(e) => handleWidthChange(Number(e.target.value))}
            className="w-14 bg-transparent font-mono text-xs text-right focus-visible:outline-none"
            style={STYLE_TEXT_PRIMARY}
          />
        </label>

        <button
          type="button"
          aria-label={state.lockAspectRatio ? 'Unlock aspect ratio' : 'Lock aspect ratio'}
          aria-pressed={state.lockAspectRatio}
          onClick={() => commit({ ...state, lockAspectRatio: !state.lockAspectRatio })}
          className="prism-chip h-8 w-8 rounded-xl border inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
          style={state.lockAspectRatio ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
        >
          {state.lockAspectRatio ? (
            <Link2 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          ) : (
            <Link2Off className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          )}
        </button>

        <label className="prism-chip h-8 px-2.5 rounded-xl border inline-flex items-center gap-1 text-xs" style={STYLE_BORDER_DIVIDER}>
          <span className="font-mono font-semibold" style={STYLE_TEXT_SECONDARY}>
            H
          </span>
          <input
            type="number"
            aria-label="Transform height"
            min={1}
            value={state.height}
            onChange={(e) => handleHeightChange(Number(e.target.value))}
            className="w-14 bg-transparent font-mono text-xs text-right focus-visible:outline-none"
            style={STYLE_TEXT_PRIMARY}
          />
        </label>
      </div>

      <label className="prism-chip h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs" style={STYLE_BORDER_DIVIDER}>
        <RotateCw className="w-3.5 h-3.5 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
        <input
          type="number"
          aria-label="Rotation angle in degrees"
          min={-360}
          max={360}
          value={state.rotation}
          onChange={(e) => {
            const val = Number(e.target.value);
            commit({ ...state, rotation: Number.isFinite(val) ? Math.min(360, Math.max(-360, val)) : 0 });
          }}
          className="w-12 bg-transparent font-mono text-xs text-right focus-visible:outline-none"
          style={STYLE_TEXT_PRIMARY}
        />
        <span className="font-mono text-[11px]" style={STYLE_TEXT_SECONDARY}>
          deg
        </span>
      </label>

      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          aria-pressed={state.skewEnabled}
          onClick={() => commit({ ...state, skewEnabled: !state.skewEnabled })}
          className="prism-chip h-8 px-2.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
          style={state.skewEnabled ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
        >
          <MoveDiagonal2 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Skew</span>
        </button>

        <button
          type="button"
          aria-pressed={state.perspectiveEnabled}
          onClick={() => commit({ ...state, perspectiveEnabled: !state.perspectiveEnabled })}
          className="prism-chip h-8 px-2.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
          style={state.perspectiveEnabled ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
        >
          <span>Perspective</span>
        </button>
      </div>

      <label className="prism-chip h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs" style={STYLE_BORDER_DIVIDER}>
        <Grid3x3 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
        <select
          aria-label="Bezier mesh warp preset"
          value={state.warpPreset}
          onChange={(e) => commit({ ...state, warpPreset: e.target.value as WarpGridPreset })}
          className="bg-transparent text-xs font-medium cursor-pointer focus-visible:outline-none"
          style={STYLE_TEXT_PRIMARY}
        >
          {WARP_PRESETS.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export const FreeTransformWarpGridBar = /*#__PURE__*/ memoWithDisplayName(
  FreeTransformWarpGridBarInner,
  'FreeTransformWarpGridBar'
);
