'use client';

import { useState } from 'react';
import { Contrast, Eye, RotateCcw, Sparkles } from 'lucide-react';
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

export type MaskOverlayViewMode = 'onion-skin' | 'marching-ants' | 'rubylith-red' | 'bw-matte';

export interface SelectMaskEdgeState {
  viewMode: MaskOverlayViewMode;
  edgeDetection: number;
  smooth: number;
  feather: number;
  contrast: number;
  shiftEdge: number;
  inverted: boolean;
}

type SelectMaskEdgeRefinementBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange' | 'defaultValue'>;

export interface SelectMaskEdgeRefinementProps extends SelectMaskEdgeRefinementBaseProps {
  /** Initial mask refinement values. */
  defaultValue?: Partial<SelectMaskEdgeState>;
  /** Fired whenever any slider, overlay view mode, invert, or reset action updates state. */
  onChange?: (state: SelectMaskEdgeState) => void;
  /** Optional callback fired when Invert Mask is toggled. */
  onInvert?: (inverted: boolean) => void;
  /** Optional callback fired when Reset is triggered. */
  onReset?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('select-mask-edge-refinement');

const DEFAULT_STATE: SelectMaskEdgeState = {
  viewMode: 'onion-skin',
  edgeDetection: 8,
  smooth: 12,
  feather: 2,
  contrast: 15,
  shiftEdge: 0,
  inverted: false,
};

interface ViewModeDef {
  id: MaskOverlayViewMode;
  label: string;
}

const VIEW_MODES: ReadonlyArray<ViewModeDef> = [
  { id: 'onion-skin', label: 'Onion Skin' },
  { id: 'marching-ants', label: 'Marching Ants' },
  { id: 'rubylith-red', label: 'Rubylith Red' },
  { id: 'bw-matte', label: 'B&W Matte' },
];

type NumericSliderKey = 'edgeDetection' | 'smooth' | 'feather' | 'contrast' | 'shiftEdge';

interface SliderDef {
  key: NumericSliderKey;
  label: string;
  min: number;
  max: number;
  unit: string;
}

const SLIDERS: ReadonlyArray<SliderDef> = [
  { key: 'edgeDetection', label: 'Edge Detection', min: 0, max: 100, unit: 'px' },
  { key: 'smooth', label: 'Smooth', min: 0, max: 100, unit: '' },
  { key: 'feather', label: 'Feather', min: 0, max: 100, unit: 'px' },
  { key: 'contrast', label: 'Contrast', min: 0, max: 100, unit: '%' },
  { key: 'shiftEdge', label: 'Shift Edge', min: -100, max: 100, unit: '%' },
];

function SelectMaskEdgeRefinementInner({
  defaultValue,
  onChange,
  onInvert,
  onReset,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SelectMaskEdgeRefinementProps) {
  const override = useComponentOverride('SelectMaskEdgeRefinement');
  const [state, setState] = useState<SelectMaskEdgeState>(() => ({
    ...DEFAULT_STATE,
    ...defaultValue,
  }));

  const commit = (next: SelectMaskEdgeState) => {
    setState(next);
    onChange?.(next);
  };

  const handleInvert = () => {
    const nextInverted = !state.inverted;
    commit({ ...state, inverted: nextInverted });
    onInvert?.(nextInverted);
  };

  const handleReset = () => {
    commit({ ...DEFAULT_STATE });
    onReset?.();
  };

  const merged = mergeProps({
    themeTarget: themeProps('SelectMaskEdgeRefinement', { viewMode: state.viewMode, inverted: state.inverted }),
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
          <Sparkles className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_PRIMARY}>
            Select &amp; Mask
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md border" style={STYLE_BORDER_DIVIDER}>
          {state.inverted ? 'Inverted' : 'Normal'}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-xs font-medium" style={STYLE_TEXT_SECONDARY}>
          <Eye className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>View Overlay</span>
        </div>
        <div role="group" aria-label="Mask overlay view mode" className="grid grid-cols-2 gap-1.5">
          {VIEW_MODES.map((mode) => {
            const active = state.viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={active}
                onClick={() => commit({ ...state, viewMode: mode.id })}
                className="prism-chip h-8 px-2.5 rounded-xl text-xs font-medium cursor-pointer border focus-visible:outline-none focus-visible:ring-2"
                style={active ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-1 border-t" style={STYLE_BORDER_DIVIDER}>
        {SLIDERS.map((slider) => {
          const val = state[slider.key];
          return (
            <label key={slider.key} className="flex flex-col gap-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
                  {slider.label}
                </span>
                <span className="font-mono" style={STYLE_TEXT_PRIMARY}>
                  {val > 0 && slider.min < 0 ? `+${val}` : val}
                  {slider.unit}
                </span>
              </div>
              <input
                type="range"
                aria-label={slider.label}
                min={slider.min}
                max={slider.max}
                value={val}
                onChange={(e) => commit({ ...state, [slider.key]: Number(e.target.value) })}
                className="w-full cursor-pointer"
              />
            </label>
          );
        })}
      </div>

      <div className="flex items-center gap-2 pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
        <button
          type="button"
          aria-pressed={state.inverted}
          onClick={handleInvert}
          className="prism-chip flex-1 h-8 px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer border focus-visible:outline-none focus-visible:ring-2"
          style={state.inverted ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
        >
          <Contrast className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Invert Mask</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="prism-chip h-8 px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer border focus-visible:outline-none focus-visible:ring-2"
          style={STYLE_BORDER_DIVIDER}
        >
          <RotateCcw className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}

export const SelectMaskEdgeRefinement = /*#__PURE__*/ memoWithDisplayName(
  SelectMaskEdgeRefinementInner,
  'SelectMaskEdgeRefinement'
);
