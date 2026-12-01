'use client';

import { useState } from 'react';
import { RotateCcw, SunMedium } from 'lucide-react';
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

export interface VibranceExposureValue {
  exposure: number;
  offset: number;
  gamma: number;
  temperature: number;
  tint: number;
  vibrance: number;
}

type VibranceExposureStripBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface VibranceExposureStripProps extends VibranceExposureStripBaseProps {
  /** Controlled perceptual exposure & vibrance values. */
  value?: VibranceExposureValue;
  /** Initial uncontrolled values. */
  defaultValue?: Partial<VibranceExposureValue>;
  /** Fired whenever any slider changes or is double-click reset. */
  onChange?: (next: VibranceExposureValue) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('vibrance-exposure-strip');

export const DEFAULT_VIBRANCE_EXPOSURE: Readonly<VibranceExposureValue> = Object.freeze({
  exposure: 0,
  offset: 0,
  gamma: 1.0,
  temperature: 0,
  tint: 0,
  vibrance: 0,
});

interface SliderDef {
  key: keyof VibranceExposureValue;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultVal: number;
  format: (v: number) => string;
}

const SLIDER_DEFS: ReadonlyArray<SliderDef> = [
  {
    key: 'exposure',
    label: 'Exposure',
    min: -5,
    max: 5,
    step: 0.05,
    defaultVal: 0,
    format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(2)} EV`,
  },
  {
    key: 'offset',
    label: 'Offset',
    min: -0.5,
    max: 0.5,
    step: 0.01,
    defaultVal: 0,
    format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(2)}`,
  },
  {
    key: 'gamma',
    label: 'Gamma',
    min: 0.1,
    max: 3.0,
    step: 0.01,
    defaultVal: 1.0,
    format: (v) => v.toFixed(2),
  },
  {
    key: 'temperature',
    label: 'Temperature',
    min: -100,
    max: 100,
    step: 1,
    defaultVal: 0,
    format: (v) => `${v > 0 ? '+' : ''}${v}`,
  },
  {
    key: 'tint',
    label: 'Tint',
    min: -100,
    max: 100,
    step: 1,
    defaultVal: 0,
    format: (v) => `${v > 0 ? '+' : ''}${v}`,
  },
  {
    key: 'vibrance',
    label: 'Vibrance (Skin-Safe)',
    min: -100,
    max: 100,
    step: 1,
    defaultVal: 0,
    format: (v) => `${v > 0 ? '+' : ''}${v}`,
  },
];

function VibranceExposureStripInner({
  value: controlledValue,
  defaultValue,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: VibranceExposureStripProps) {
  const override = useComponentOverride('VibranceExposureStrip');
  const [internalValue, setInternalValue] = useState<VibranceExposureValue>(() => ({
    ...DEFAULT_VIBRANCE_EXPOSURE,
    ...defaultValue,
  }));

  const current = controlledValue ?? internalValue;

  const updateField = (key: keyof VibranceExposureValue, val: number) => {
    const next: VibranceExposureValue = { ...current, [key]: val };
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const resetAll = () => {
    const next: VibranceExposureValue = { ...DEFAULT_VIBRANCE_EXPOSURE };
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('VibranceExposureStrip', { exposure: current.exposure }),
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
          <SunMedium className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Exposure &amp; Vibrance
          </span>
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="prism-chip h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
          style={STYLE_TEXT_SECONDARY}
        >
          <RotateCcw className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Reset All</span>
        </button>
      </div>

      <div className="flex flex-col gap-2">
        {SLIDER_DEFS.map((def) => {
          const val = current[def.key];
          return (
            <label key={def.key} className="flex items-center gap-2 text-xs">
              <span className="w-32 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
                {def.label}
              </span>
              <input
                type="range"
                aria-label={def.label}
                title="Double-click to reset to default"
                min={def.min}
                max={def.max}
                step={def.step}
                value={val}
                onChange={(e) => updateField(def.key, Number(e.target.value))}
                onDoubleClick={() => updateField(def.key, def.defaultVal)}
                className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
                style={STYLE_PRIMARY_MAIN}
              />
              <span className="font-mono w-16 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
                {def.format(val)}
              </span>
            </label>
          );
        })}
      </div>

      <p className="text-[11px] m-0" style={STYLE_TEXT_SECONDARY}>
        Tip: Double-click any slider to reset it to its default neutral value.
      </p>
    </div>
  );
}

export const VibranceExposureStrip = /*#__PURE__*/ memoWithDisplayName(
  VibranceExposureStripInner,
  'VibranceExposureStrip'
);
