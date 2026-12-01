'use client';

import { useState } from 'react';
import { BarChart3, RotateCcw } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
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

export interface LevelsValue {
  shadows: number;
  midtones: number;
  highlights: number;
  outputBlack: number;
  outputWhite: number;
}

type LevelsBlackWhiteSliderBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface LevelsBlackWhiteSliderProps extends LevelsBlackWhiteSliderBaseProps {
  /** Controlled levels state. */
  value?: LevelsValue;
  /** Initial uncontrolled levels state. */
  defaultValue?: Partial<LevelsValue>;
  /** Optional normalized histogram bucket heights (0..1). */
  histogram?: ReadonlyArray<number>;
  /** Fired whenever any input or output level slider changes. */
  onChange?: (next: LevelsValue) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('levels-black-white-slider');

export const DEFAULT_LEVELS_VALUE: Readonly<LevelsValue> = Object.freeze({
  shadows: 0,
  midtones: 1.0,
  highlights: 255,
  outputBlack: 0,
  outputWhite: 255,
});

const DEFAULT_HISTOGRAM: ReadonlyArray<number> = [
  0.08, 0.14, 0.22, 0.35, 0.48, 0.62, 0.74, 0.85,
  0.92, 0.88, 0.76, 0.64, 0.58, 0.66, 0.78, 0.86,
  0.95, 0.9, 0.78, 0.65, 0.52, 0.44, 0.36, 0.28,
  0.22, 0.18, 0.14, 0.1, 0.08, 0.06, 0.05, 0.04,
];

function LevelsBlackWhiteSliderInner({
  value: controlledValue,
  defaultValue,
  histogram = DEFAULT_HISTOGRAM,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: LevelsBlackWhiteSliderProps) {
  const override = useComponentOverride('LevelsBlackWhiteSlider');
  const [internalValue, setInternalValue] = useState<LevelsValue>(() => ({
    ...DEFAULT_LEVELS_VALUE,
    ...defaultValue,
  }));

  const current = controlledValue ?? internalValue;

  const updateField = <K extends keyof LevelsValue>(key: K, val: LevelsValue[K]) => {
    const next: LevelsValue = { ...current, [key]: val };
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const resetAll = () => {
    const next: LevelsValue = { ...DEFAULT_LEVELS_VALUE };
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const shadowsX = Math.round((current.shadows / 255) * 240);
  const highlightsX = Math.round((current.highlights / 255) * 240);
  const midNorm = Math.min(1, Math.max(0, Math.log10(current.midtones) / 2 + 0.5));
  const midtonesX = Math.round(shadowsX + (highlightsX - shadowsX) * midNorm);

  const barCount = Math.max(1, histogram.length);
  const barWidth = 240 / barCount;

  const merged = mergeProps({
    themeTarget: themeProps('LevelsBlackWhiteSlider', {
      shadows: current.shadows,
      highlights: current.highlights,
    }),
    baseClassName: cx(
      ROOT_CLASS,
      'prism-slab rounded-2xl p-4 flex flex-col gap-3 border'
    ),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div
      ref={ref}
      {...rest}
      {...merged}
      style={{ ...STYLE_BORDER_DIVIDER, ...merged.style }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <BarChart3 className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Levels
          </span>
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="prism-chip h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
          style={STYLE_TEXT_SECONDARY}
        >
          <RotateCcw className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="rounded-xl p-2 prism-chip border" style={STYLE_BORDER_DIVIDER}>
        <svg
          viewBox="0 0 240 64"
          className="w-full h-16 block prism-contain-box"
          role="img"
          aria-label="Tonal histogram"
        >
          {histogram.map((bin, idx) => {
            const clamped = Math.min(1, Math.max(0, bin));
            const height = Math.max(2, Math.round(clamped * 58));
            const x = idx * barWidth;
            const y = 62 - height;
            return (
              <rect
                key={`bin-${x.toFixed(2)}`}
                x={x}
                y={y}
                width={Math.max(1, barWidth - 1)}
                height={height}
                rx={1}
                className="fill-current opacity-55"
                style={STYLE_TEXT_PRIMARY}
              />
            );
          })}
          <line
            x1={shadowsX}
            y1={0}
            x2={shadowsX}
            y2={64}
            strokeWidth={1.5}
            className="stroke-current"
            style={STYLE_TEXT_SECONDARY}
          />
          <line
            x1={midtonesX}
            y1={0}
            x2={midtonesX}
            y2={64}
            strokeWidth={1.5}
            strokeDasharray="3 2"
            className="stroke-current"
            style={STYLE_PRIMARY_MAIN}
          />
          <line
            x1={highlightsX}
            y1={0}
            x2={highlightsX}
            y2={64}
            strokeWidth={1.5}
            className="stroke-current"
            style={STYLE_TEXT_PRIMARY}
          />
        </svg>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
          Input Levels
        </span>

        <label className="flex items-center gap-2 text-xs">
          <span className="w-20 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Shadows
          </span>
          <input
            type="range"
            aria-label="Input shadows"
            min={0}
            max={250}
            value={current.shadows}
            onChange={(e) => updateField('shadows', Number(e.target.value))}
            className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
          <span className="font-mono w-10 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
            {current.shadows}
          </span>
        </label>

        <label className="flex items-center gap-2 text-xs">
          <span className="w-20 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Midtones
          </span>
          <input
            type="range"
            aria-label="Input midtones"
            min={0.1}
            max={9.99}
            step={0.01}
            value={current.midtones}
            onChange={(e) => updateField('midtones', Number(e.target.value))}
            className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
          <span className="font-mono w-10 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
            {current.midtones.toFixed(2)}
          </span>
        </label>

        <label className="flex items-center gap-2 text-xs">
          <span className="w-20 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Highlights
          </span>
          <input
            type="range"
            aria-label="Input highlights"
            min={5}
            max={255}
            value={current.highlights}
            onChange={(e) => updateField('highlights', Number(e.target.value))}
            className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
          <span className="font-mono w-10 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
            {current.highlights}
          </span>
        </label>
      </div>

      <div className="pt-2 border-t flex flex-col gap-2" style={STYLE_BORDER_DIVIDER}>
        <span className="text-[11px] font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
          Output Clamp
        </span>

        <label className="flex items-center gap-2 text-xs">
          <span className="w-20 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Black Point
          </span>
          <input
            type="range"
            aria-label="Output black point"
            min={0}
            max={255}
            value={current.outputBlack}
            onChange={(e) => updateField('outputBlack', Number(e.target.value))}
            className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
          <span className="font-mono w-10 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
            {current.outputBlack}
          </span>
        </label>

        <label className="flex items-center gap-2 text-xs">
          <span className="w-20 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            White Point
          </span>
          <input
            type="range"
            aria-label="Output white point"
            min={0}
            max={255}
            value={current.outputWhite}
            onChange={(e) => updateField('outputWhite', Number(e.target.value))}
            className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
          <span className="font-mono w-10 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
            {current.outputWhite}
          </span>
        </label>
      </div>
    </div>
  );
}

export const LevelsBlackWhiteSlider = /*#__PURE__*/ memoWithDisplayName(
  LevelsBlackWhiteSliderInner,
  'LevelsBlackWhiteSlider'
);
