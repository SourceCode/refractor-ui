'use client';

import { useState } from 'react';
import { ArrowLeftRight, Pipette, RotateCcw } from 'lucide-react';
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

export type HueTargetRange = 'Master' | 'Reds' | 'Yellows' | 'Greens' | 'Cyans' | 'Blues' | 'Magentas';

export interface HueSaturationValue {
  targetRange: HueTargetRange;
  hue: number;
  saturation: number;
  lightness: number;
  rangeStart: number;
  rangeEnd: number;
  falloff: number;
  invertRange: boolean;
  samplerActive: boolean;
}

type HueSaturationRangePanelBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface HueSaturationRangePanelProps extends HueSaturationRangePanelBaseProps {
  /** Controlled HSL range adjustment state. */
  value?: HueSaturationValue;
  /** Initial uncontrolled HSL range adjustment state. */
  defaultValue?: Partial<HueSaturationValue>;
  /** Fired when any slider, target swatch, or range control changes. */
  onChange?: (next: HueSaturationValue) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('hue-saturation-range-panel');

export const DEFAULT_HUE_SATURATION: Readonly<HueSaturationValue> = Object.freeze({
  targetRange: 'Master',
  hue: 0,
  saturation: 0,
  lightness: 0,
  rangeStart: 30,
  rangeEnd: 120,
  falloff: 15,
  invertRange: false,
  samplerActive: false,
});

interface RangeSwatch {
  id: HueTargetRange;
  swatchClass: string;
}

const RANGE_SWATCHES: ReadonlyArray<RangeSwatch> = [
  { id: 'Master', swatchClass: 'bg-gradient-to-r from-red-500 via-emerald-500 to-violet-500' },
  { id: 'Reds', swatchClass: 'bg-red-500' },
  { id: 'Yellows', swatchClass: 'bg-yellow-400' },
  { id: 'Greens', swatchClass: 'bg-emerald-500' },
  { id: 'Cyans', swatchClass: 'bg-cyan-400' },
  { id: 'Blues', swatchClass: 'bg-blue-500' },
  { id: 'Magentas', swatchClass: 'bg-fuchsia-500' },
];

function HueSaturationRangePanelInner({
  value: controlledValue,
  defaultValue,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: HueSaturationRangePanelProps) {
  const override = useComponentOverride('HueSaturationRangePanel');
  const [internalValue, setInternalValue] = useState<HueSaturationValue>(() => ({
    ...DEFAULT_HUE_SATURATION,
    ...defaultValue,
  }));

  const current = controlledValue ?? internalValue;

  const updateField = <K extends keyof HueSaturationValue>(
    key: K,
    val: HueSaturationValue[K]
  ) => {
    const next: HueSaturationValue = { ...current, [key]: val };
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const resetAll = () => {
    const next: HueSaturationValue = { ...DEFAULT_HUE_SATURATION };
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const activeSwatch =
    RANGE_SWATCHES.find((s) => s.id === current.targetRange) ?? RANGE_SWATCHES[0];

  const merged = mergeProps({
    themeTarget: themeProps('HueSaturationRangePanel', { targetRange: current.targetRange }),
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
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Hue / Saturation
          </span>
          <div
            className="inline-flex items-center rounded-lg overflow-hidden border h-5 w-16"
            style={STYLE_BORDER_DIVIDER}
            aria-label="Before and after color preview"
          >
            <span className={cx('w-1/2 h-full', activeSwatch?.swatchClass)} title="Before" />
            <span
              className={cx('w-1/2 h-full', activeSwatch?.swatchClass)}
              style={{
                filter: `hue-rotate(${current.hue}deg) saturate(${100 + current.saturation}%) brightness(${100 + current.lightness}%)`,
              }}
              title="After"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Eyedropper range sampler"
            aria-pressed={current.samplerActive}
            onClick={() => updateField('samplerActive', !current.samplerActive)}
            className={cx(
              'h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2',
              current.samplerActive ? 'shadow-sm' : 'prism-chip'
            )}
            style={current.samplerActive ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
          >
            <Pipette className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Sample</span>
          </button>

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
      </div>

      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Target color range swatches">
        {RANGE_SWATCHES.map((swatch) => {
          const isSelected = current.targetRange === swatch.id;
          return (
            <button
              key={swatch.id}
              type="button"
              aria-label={`Target ${swatch.id}`}
              aria-pressed={isSelected}
              onClick={() => updateField('targetRange', swatch.id)}
              className={cx(
                'h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer border focus-visible:outline-none focus-visible:ring-2',
                isSelected ? 'shadow-sm' : 'prism-chip'
              )}
              style={isSelected ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
            >
              <span className={cx('w-3 h-3 rounded-full shrink-0', swatch.swatchClass)} aria-hidden="true" />
              <span>{swatch.id}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2 text-xs">
          <span className="w-20 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Hue
          </span>
          <input
            type="range"
            aria-label="Hue shift"
            min={-180}
            max={180}
            value={current.hue}
            onChange={(e) => updateField('hue', Number(e.target.value))}
            className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
          <span className="font-mono w-12 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
            {current.hue > 0 ? `+${current.hue}` : current.hue}°
          </span>
        </label>

        <label className="flex items-center gap-2 text-xs">
          <span className="w-20 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Saturation
          </span>
          <input
            type="range"
            aria-label="Saturation shift"
            min={-100}
            max={100}
            value={current.saturation}
            onChange={(e) => updateField('saturation', Number(e.target.value))}
            className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
          <span className="font-mono w-12 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
            {current.saturation > 0 ? `+${current.saturation}` : current.saturation}
          </span>
        </label>

        <label className="flex items-center gap-2 text-xs">
          <span className="w-20 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Lightness
          </span>
          <input
            type="range"
            aria-label="Lightness shift"
            min={-100}
            max={100}
            value={current.lightness}
            onChange={(e) => updateField('lightness', Number(e.target.value))}
            className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
          <span className="font-mono w-12 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
            {current.lightness > 0 ? `+${current.lightness}` : current.lightness}
          </span>
        </label>
      </div>

      <div className="pt-2 border-t flex flex-col gap-2" style={STYLE_BORDER_DIVIDER}>
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Dual-Spectrum Hue Range
          </span>
          <button
            type="button"
            aria-label="Invert hue range"
            aria-pressed={current.invertRange}
            onClick={() => updateField('invertRange', !current.invertRange)}
            className={cx(
              'h-6 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2',
              current.invertRange ? 'shadow-sm' : 'prism-chip'
            )}
            style={current.invertRange ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
          >
            <ArrowLeftRight className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>{current.invertRange ? 'Inverted' : 'Invert Range'}</span>
          </button>
        </div>

        <div className="flex flex-col gap-1" aria-hidden="true">
          <div className="h-2.5 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 via-emerald-500 via-cyan-400 via-blue-500 to-fuchsia-500" />
          <div
            className="h-2.5 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 via-emerald-500 via-cyan-400 via-blue-500 to-fuchsia-500"
            style={{ filter: `hue-rotate(${current.hue}deg)` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <label className="flex items-center gap-1.5 text-xs">
            <span className="shrink-0" style={STYLE_TEXT_SECONDARY}>Start</span>
            <input
              type="range"
              aria-label="Hue range start"
              min={0}
              max={360}
              value={current.rangeStart}
              onChange={(e) => updateField('rangeStart', Number(e.target.value))}
              className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
              style={STYLE_PRIMARY_MAIN}
            />
            <span className="font-mono w-9 text-right" style={STYLE_TEXT_PRIMARY}>
              {current.rangeStart}°
            </span>
          </label>

          <label className="flex items-center gap-1.5 text-xs">
            <span className="shrink-0" style={STYLE_TEXT_SECONDARY}>End</span>
            <input
              type="range"
              aria-label="Hue range end"
              min={0}
              max={360}
              value={current.rangeEnd}
              onChange={(e) => updateField('rangeEnd', Number(e.target.value))}
              className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
              style={STYLE_PRIMARY_MAIN}
            />
            <span className="font-mono w-9 text-right" style={STYLE_TEXT_PRIMARY}>
              {current.rangeEnd}°
            </span>
          </label>

          <label className="flex items-center gap-1.5 text-xs">
            <span className="shrink-0" style={STYLE_TEXT_SECONDARY}>Falloff</span>
            <input
              type="range"
              aria-label="Hue range falloff"
              min={0}
              max={90}
              value={current.falloff}
              onChange={(e) => updateField('falloff', Number(e.target.value))}
              className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
              style={STYLE_PRIMARY_MAIN}
            />
            <span className="font-mono w-9 text-right" style={STYLE_TEXT_PRIMARY}>
              {current.falloff}°
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}

export const HueSaturationRangePanel = /*#__PURE__*/ memoWithDisplayName(
  HueSaturationRangePanelInner,
  'HueSaturationRangePanel'
);
