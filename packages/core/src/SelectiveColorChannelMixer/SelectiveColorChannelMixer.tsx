'use client';

import { useState } from 'react';
import { ChevronDown, Droplets, RotateCcw } from 'lucide-react';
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

export type SelectiveColorFamily =
  | 'Reds'
  | 'Yellows'
  | 'Greens'
  | 'Cyans'
  | 'Blues'
  | 'Magentas'
  | 'Whites'
  | 'Neutrals'
  | 'Blacks';

export type ChannelMixMode = 'CMYK' | 'RGB';

export interface ChannelMixChannels {
  cyan: number;
  magenta: number;
  yellow: number;
  black: number;
  red: number;
  green: number;
  blue: number;
}

export interface SelectiveColorMixerValue {
  family: SelectiveColorFamily;
  mode: ChannelMixMode;
  monochrome: boolean;
  channels: ChannelMixChannels;
}

type SelectiveColorChannelMixerBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface SelectiveColorChannelMixerProps extends SelectiveColorChannelMixerBaseProps {
  /** Controlled selective color mixer state. */
  value?: SelectiveColorMixerValue;
  /** Initial uncontrolled mixer state. */
  defaultValue?: Partial<SelectiveColorMixerValue>;
  /** Fired whenever family, mode, monochrome toggle, or channel slider changes. */
  onChange?: (next: SelectiveColorMixerValue) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('selective-color-channel-mixer');

const DEFAULT_CHANNELS: Readonly<ChannelMixChannels> = Object.freeze({
  cyan: 0,
  magenta: 0,
  yellow: 0,
  black: 0,
  red: 0,
  green: 0,
  blue: 0,
});

export const DEFAULT_SELECTIVE_COLOR: Readonly<SelectiveColorMixerValue> = Object.freeze({
  family: 'Reds',
  mode: 'CMYK',
  monochrome: false,
  channels: { ...DEFAULT_CHANNELS },
});

export const COLOR_FAMILIES: ReadonlyArray<SelectiveColorFamily> = [
  'Reds',
  'Yellows',
  'Greens',
  'Cyans',
  'Blues',
  'Magentas',
  'Whites',
  'Neutrals',
  'Blacks',
];

interface ChannelSliderDef {
  key: keyof ChannelMixChannels;
  label: string;
  accentClass: string;
}

const CMYK_SLIDERS: ReadonlyArray<ChannelSliderDef> = [
  { key: 'cyan', label: 'Cyan', accentClass: 'text-cyan-500' },
  { key: 'magenta', label: 'Magenta', accentClass: 'text-fuchsia-500' },
  { key: 'yellow', label: 'Yellow', accentClass: 'text-yellow-500' },
  { key: 'black', label: 'Black', accentClass: 'text-slate-500' },
];

const RGB_SLIDERS: ReadonlyArray<ChannelSliderDef> = [
  { key: 'red', label: 'Red', accentClass: 'text-red-500' },
  { key: 'green', label: 'Green', accentClass: 'text-emerald-500' },
  { key: 'blue', label: 'Blue', accentClass: 'text-blue-500' },
];

function SelectiveColorChannelMixerInner({
  value: controlledValue,
  defaultValue,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SelectiveColorChannelMixerProps) {
  const override = useComponentOverride('SelectiveColorChannelMixer');
  const [internalValue, setInternalValue] = useState<SelectiveColorMixerValue>(() => ({
    family: defaultValue?.family ?? DEFAULT_SELECTIVE_COLOR.family,
    mode: defaultValue?.mode ?? DEFAULT_SELECTIVE_COLOR.mode,
    monochrome: defaultValue?.monochrome ?? DEFAULT_SELECTIVE_COLOR.monochrome,
    channels: { ...DEFAULT_CHANNELS, ...defaultValue?.channels },
  }));

  const current = controlledValue ?? internalValue;
  const activeSliders = current.mode === 'CMYK' ? CMYK_SLIDERS : RGB_SLIDERS;

  const commit = (next: SelectiveColorMixerValue) => {
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const updateChannel = (key: keyof ChannelMixChannels, val: number) => {
    commit({
      ...current,
      channels: {
        ...current.channels,
        [key]: val,
      },
    });
  };

  const resetChannels = () => {
    commit({
      ...current,
      channels: { ...DEFAULT_CHANNELS },
    });
  };

  const merged = mergeProps({
    themeTarget: themeProps('SelectiveColorChannelMixer', {
      family: current.family,
      mode: current.mode,
      monochrome: current.monochrome,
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Droplets className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Selective Color Mixer
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex items-center gap-1" role="group" aria-label="Channel color space">
            {(['CMYK', 'RGB'] as ReadonlyArray<ChannelMixMode>).map((mode) => {
              const active = current.mode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => commit({ ...current, mode })}
                  className={cx(
                    'h-7 px-2 rounded-lg text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2',
                    active ? 'shadow-sm' : 'prism-chip'
                  )}
                  style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
                >
                  {mode}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={resetChannels}
            className="prism-chip h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_TEXT_SECONDARY}
          >
            <RotateCcw className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="prism-chip h-8 rounded-xl px-2.5 inline-flex items-center gap-2 border" style={STYLE_BORDER_DIVIDER}>
          <span className="text-xs font-medium" style={STYLE_TEXT_SECONDARY}>
            Colors:
          </span>
          <span className="relative inline-flex items-center h-full">
            <select
              aria-label="Color family"
              value={current.family}
              onChange={(e) => commit({ ...current, family: e.target.value as SelectiveColorFamily })}
              className="appearance-none bg-transparent text-xs font-semibold pr-5 focus-visible:outline-none cursor-pointer"
              style={STYLE_TEXT_PRIMARY}
            >
              {COLOR_FAMILIES.map((family) => (
                <option key={family} value={family}>
                  {family}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="w-3.5 h-3.5 pointer-events-none shrink-0 absolute right-0 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
              style={STYLE_TEXT_SECONDARY}
            />
          </span>
        </label>

        <label className="flex items-center gap-1.5 text-xs cursor-pointer" style={STYLE_TEXT_PRIMARY}>
          <input
            type="checkbox"
            aria-label="Monochrome mix"
            checked={current.monochrome}
            onChange={(e) => commit({ ...current, monochrome: e.target.checked })}
            className="cursor-pointer focus-visible:outline-none"
          />
          <span>Monochrome</span>
        </label>
      </div>

      <div className="flex flex-col gap-2">
        {activeSliders.map((slider) => {
          const val = current.channels[slider.key];
          return (
            <label key={slider.key} className="flex items-center gap-2 text-xs">
              <span className={cx('w-16 font-semibold shrink-0', slider.accentClass)}>
                {slider.label}
              </span>
              <input
                type="range"
                aria-label={`${slider.label} percentage`}
                min={-100}
                max={100}
                value={val}
                onChange={(e) => updateChannel(slider.key, Number(e.target.value))}
                className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
                style={STYLE_PRIMARY_MAIN}
              />
              <span className="font-mono w-12 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
                {val > 0 ? `+${val}%` : `${val}%`}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export const SelectiveColorChannelMixer = /*#__PURE__*/ memoWithDisplayName(
  SelectiveColorChannelMixerInner,
  'SelectiveColorChannelMixer'
);
