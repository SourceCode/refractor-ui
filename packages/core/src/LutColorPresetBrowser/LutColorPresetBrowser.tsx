'use client';

import { useState } from 'react';
import { Film, RotateCcw } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BORDER_DIVIDER,
  STYLE_BORDER_PRIMARY,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface LutPresetItem {
  id: string;
  name: string;
  fileName: string;
  category: string;
  previewGradientClass: string;
  cssFilter: string;
}

export interface LutBrowserSelection {
  presetId: string;
  intensity: number;
}

type LutColorPresetBrowserBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface LutColorPresetBrowserProps extends LutColorPresetBrowserBaseProps {
  /** Available .cube LUT / color preset cards. */
  presets?: ReadonlyArray<LutPresetItem>;
  /** Controlled active LUT preset ID. */
  activePresetId?: string;
  /** Initial uncontrolled LUT preset ID. */
  defaultPresetId?: string;
  /** Controlled intensity/opacity percentage (0..100). */
  intensity?: number;
  /** Initial uncontrolled intensity percentage (0..100). */
  defaultIntensity?: number;
  /** Fired whenever the active LUT preset or intensity slider changes. */
  onChange?: (next: LutBrowserSelection) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('lut-color-preset-browser');

export const DEFAULT_LUT_PRESETS: ReadonlyArray<LutPresetItem> = [
  {
    id: 'kodak-2383',
    name: 'Kodak 2383 Print',
    fileName: 'kodak_2383_d65.cube',
    category: 'Film',
    previewGradientClass: 'bg-gradient-to-br from-amber-500 via-orange-600 to-teal-900',
    cssFilter: 'contrast(1.12) saturate(1.15) sepia(0.12)',
  },
  {
    id: 'teal-orange',
    name: 'Cinema Teal & Amber',
    fileName: 'cinema_teal_amber.cube',
    category: 'Cinema',
    previewGradientClass: 'bg-gradient-to-br from-cyan-500 via-slate-700 to-amber-500',
    cssFilter: 'contrast(1.18) saturate(1.25)',
  },
  {
    id: 'fuji-eterna',
    name: 'Fuji Eterna Soft',
    fileName: 'fuji_eterna_250d.cube',
    category: 'Film',
    previewGradientClass: 'bg-gradient-to-br from-emerald-500 via-sky-600 to-slate-800',
    cssFilter: 'contrast(0.95) saturate(0.92) brightness(1.04)',
  },
  {
    id: 'noir-silver',
    name: 'Noir Silver Gelatin',
    fileName: 'noir_silver_bw.cube',
    category: 'Mono',
    previewGradientClass: 'bg-gradient-to-br from-slate-200 via-slate-500 to-slate-950',
    cssFilter: 'grayscale(1) contrast(1.3)',
  },
  {
    id: 'nordic-cool',
    name: 'Nordic Daylight',
    fileName: 'nordic_cool_day.cube',
    category: 'Editorial',
    previewGradientClass: 'bg-gradient-to-br from-sky-300 via-indigo-400 to-slate-700',
    cssFilter: 'hue-rotate(-10deg) saturate(0.88) contrast(1.06)',
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour Warmth',
    fileName: 'golden_hour_warm.cube',
    category: 'Portrait',
    previewGradientClass: 'bg-gradient-to-br from-yellow-300 via-amber-500 to-rose-600',
    cssFilter: 'sepia(0.22) saturate(1.22) brightness(1.05)',
  },
];

function LutColorPresetBrowserInner({
  presets = DEFAULT_LUT_PRESETS,
  activePresetId: controlledPresetId,
  defaultPresetId = DEFAULT_LUT_PRESETS[0]?.id ?? 'cinematic-teal',
  intensity: controlledIntensity,
  defaultIntensity = 75,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: LutColorPresetBrowserProps) {
  const override = useComponentOverride('LutColorPresetBrowser');
  const [internalPresetId, setInternalPresetId] = useState(defaultPresetId);
  const [internalIntensity, setInternalIntensity] = useState(defaultIntensity);

  const currentPresetId = controlledPresetId ?? internalPresetId;
  const currentIntensity = controlledIntensity ?? internalIntensity;
  const activePreset = presets.find((p) => p.id === currentPresetId) ?? presets[0];

  const selectPreset = (presetId: string) => {
    if (controlledPresetId === undefined) {
      setInternalPresetId(presetId);
    }
    onChange?.({ presetId, intensity: currentIntensity });
  };

  const updateIntensity = (nextIntensity: number) => {
    if (controlledIntensity === undefined) {
      setInternalIntensity(nextIntensity);
    }
    onChange?.({ presetId: currentPresetId, intensity: nextIntensity });
  };

  const resetIntensity = () => {
    updateIntensity(100);
  };

  const merged = mergeProps({
    themeTarget: themeProps('LutColorPresetBrowser', {
      presetId: currentPresetId,
      intensity: currentIntensity,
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
          <Film className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            3D LUT Browser (.cube)
          </span>
        </div>

        {activePreset && (
          <span className="font-mono text-[11px] truncate" style={STYLE_PRIMARY_MAIN}>
            {activePreset.fileName}
          </span>
        )}
      </div>

      <div
        className="flex items-stretch gap-2.5 overflow-x-auto pb-1"
        role="listbox"
        aria-label="LUT color presets"
      >
        {presets.map((preset) => {
          const isSelected = preset.id === currentPresetId;
          return (
            <button
              key={preset.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => selectPreset(preset.id)}
              className={cx(
                'w-32 shrink-0 rounded-xl p-1.5 flex flex-col gap-1.5 text-left border cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2',
                isSelected ? 'shadow-md' : 'prism-chip opacity-90 hover:opacity-100'
              )}
              style={isSelected ? STYLE_BORDER_PRIMARY : STYLE_BORDER_DIVIDER}
            >
              <div className="relative h-14 w-full rounded-lg overflow-hidden border" style={STYLE_BORDER_DIVIDER}>
                <div
                  className={cx('w-full h-full', preset.previewGradientClass)}
                  style={{
                    filter: preset.cssFilter,
                    opacity: isSelected ? Math.max(0.2, currentIntensity / 100) : 1,
                  }}
                />
                <span
                  className="absolute top-1 right-1 px-1.5 py-0.5 rounded text-[10px] font-semibold"
                  style={STYLE_BADGE_PRIMARY}
                >
                  {preset.category}
                </span>
              </div>
              <div className="flex flex-col px-0.5">
                <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
                  {preset.name}
                </span>
                <span className="text-[10px] font-mono truncate" style={STYLE_TEXT_SECONDARY}>
                  {preset.fileName}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
        <label className="flex items-center gap-2 text-xs flex-1 min-w-0">
          <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Intensity
          </span>
          <input
            type="range"
            aria-label="LUT intensity"
            min={0}
            max={100}
            value={currentIntensity}
            onChange={(e) => updateIntensity(Number(e.target.value))}
            className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
          <span className="font-mono w-10 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
            {currentIntensity}%
          </span>
        </label>

        <button
          type="button"
          aria-label="Reset intensity to 100%"
          onClick={resetIntensity}
          className="prism-chip h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2"
          style={STYLE_TEXT_SECONDARY}
        >
          <RotateCcw className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>100%</span>
        </button>
      </div>
    </div>
  );
}

export const LutColorPresetBrowser = /*#__PURE__*/ memoWithDisplayName(
  LutColorPresetBrowserInner,
  'LutColorPresetBrowser'
);
