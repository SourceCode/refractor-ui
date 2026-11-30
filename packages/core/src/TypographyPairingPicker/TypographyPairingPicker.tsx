'use client';

import { useState } from 'react';
import { Type } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface FontPairingOption {
  id: string;
  name: string;
  headingFont: string;
  bodyFont: string;
  mood: string;
}

export interface TypographyScaleConfig {
  pairingId: string;
  baseSizePx: number;
  lineHeight: number;
  letterSpacingEm: number;
  scaleRatio: number;
}

type TypographyBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface TypographyPairingPickerProps extends TypographyBaseProps {
  /** Curated heading/body font pairings. */
  pairings?: ReadonlyArray<FontPairingOption>;
  /** Controlled typography configuration. */
  value?: TypographyScaleConfig;
  /** Initial configuration when uncontrolled. */
  defaultValue?: TypographyScaleConfig;
  /** Fired whenever pairing or typographic sliders change. */
  onChange?: (next: TypographyScaleConfig) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('typography-pairing-picker');
const DEFAULT_PAIRINGS: ReadonlyArray<FontPairingOption> = /*#__PURE__*/ Object.freeze([
  { id: 'editorial', name: 'Editorial Serif', headingFont: 'Georgia, serif', bodyFont: 'system-ui, sans-serif', mood: 'Refined' },
  { id: 'swiss', name: 'Swiss Grotesk', headingFont: 'Inter, system-ui, sans-serif', bodyFont: 'Inter, system-ui, sans-serif', mood: 'Modern' },
  { id: 'technical', name: 'Studio Mono', headingFont: 'ui-monospace, monospace', bodyFont: 'system-ui, sans-serif', mood: 'Technical' },
]);

const DEFAULT_CONFIG: TypographyScaleConfig = {
  pairingId: 'swiss',
  baseSizePx: 16,
  lineHeight: 1.5,
  letterSpacingEm: 0,
  scaleRatio: 1.25,
};

function TypographyPairingPickerInner({
  pairings = DEFAULT_PAIRINGS,
  value: controlledValue,
  defaultValue = DEFAULT_CONFIG,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: TypographyPairingPickerProps) {
  const override = useComponentOverride('TypographyPairingPicker');
  const [internalValue, setInternalValue] = useState<TypographyScaleConfig>(defaultValue);

  const config = controlledValue ?? internalValue;
  const activePairing = pairings.find((p) => p.id === config.pairingId) ?? pairings[0];

  const update = (patch: Partial<TypographyScaleConfig>) => {
    const next: TypographyScaleConfig = { ...config, ...patch };
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('TypographyPairingPicker', { pairingId: config.pairingId }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Typography Pairing Picker" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Type aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Typography Pairings & Scale
          </span>
        </div>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {config.baseSizePx}px · {config.scaleRatio}x
        </span>
      </div>

      <div role="radiogroup" aria-label="Font pairings" className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {pairings.map((pair) => {
          const isSelected = config.pairingId === pair.id;
          return (
            <button
              key={pair.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => update({ pairingId: pair.id })}
              className={cx(
                'prism-focus-ring rounded-xl p-2.5 text-left flex flex-col gap-1 cursor-pointer',
                isSelected ? 'prism-btn-primary' : 'prism-well'
              )}
            >
              <span className="text-xs font-semibold" style={{ fontFamily: pair.headingFont }}>
                {pair.name}
              </span>
              <span className="text-[10px] opacity-80">{pair.mood}</span>
            </button>
          );
        })}
      </div>

      {/* Live Specimen Preview */}
      <div className="prism-well rounded-xl p-3 flex flex-col gap-1">
        <p
          className="font-bold leading-tight"
          style={{
            ...STYLE_TEXT_PRIMARY,
            fontFamily: activePairing?.headingFont,
            fontSize: `${Math.round(config.baseSizePx * config.scaleRatio)}px`,
            letterSpacing: `${config.letterSpacingEm}em`,
          }}
        >
          Refractive Optical Typography
        </p>
        <p
          style={{
            ...STYLE_TEXT_SECONDARY,
            fontFamily: activePairing?.bodyFont,
            fontSize: `${config.baseSizePx}px`,
            lineHeight: config.lineHeight,
            letterSpacing: `${config.letterSpacingEm}em`,
          }}
        >
          Balanced typographic rhythm tuned for crisp readability across light and dark glass surfaces.
        </p>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>Base Size ({config.baseSizePx}px)</span>
          <input
            type="range"
            min={12}
            max={24}
            step={1}
            aria-label="Base font size"
            value={config.baseSizePx}
            onChange={(e) => update({ baseSizePx: Number(e.target.value) })}
            className="prism-focus-ring w-full cursor-pointer"
          />
        </label>
        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>Line Height ({config.lineHeight.toFixed(2)})</span>
          <input
            type="range"
            min={1.1}
            max={2.0}
            step={0.05}
            aria-label="Line height"
            value={config.lineHeight}
            onChange={(e) => update({ lineHeight: Number(e.target.value) })}
            className="prism-focus-ring w-full cursor-pointer"
          />
        </label>
        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>Letter Spacing ({config.letterSpacingEm.toFixed(2)}em)</span>
          <input
            type="range"
            min={-0.05}
            max={0.15}
            step={0.01}
            aria-label="Letter spacing"
            value={config.letterSpacingEm}
            onChange={(e) => update({ letterSpacingEm: Number(e.target.value) })}
            className="prism-focus-ring w-full cursor-pointer"
          />
        </label>
        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>Type Scale ({config.scaleRatio.toFixed(2)}x)</span>
          <input
            type="range"
            min={1.1}
            max={1.5}
            step={0.05}
            aria-label="Type scale ratio"
            value={config.scaleRatio}
            onChange={(e) => update({ scaleRatio: Number(e.target.value) })}
            className="prism-focus-ring w-full cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
}

export const TypographyPairingPicker = /*#__PURE__*/ memoWithDisplayName(
  TypographyPairingPickerInner,
  'TypographyPairingPicker'
);
