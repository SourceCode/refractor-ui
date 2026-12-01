'use client';

import { useState } from 'react';
import { Compass } from 'lucide-react';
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

export type HarmonyRule = 'Complementary' | 'Analogous' | 'Triadic' | 'Split-Complementary';

export interface ColorHarmonyValue {
  baseHue: number;
  rule: HarmonyRule;
  angles: ReadonlyArray<number>;
}

type ColorHarmonySpectrumWheelBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface ColorHarmonySpectrumWheelProps extends ColorHarmonySpectrumWheelBaseProps {
  /** Controlled base hue in degrees (0..359). */
  baseHue?: number;
  /** Initial uncontrolled base hue in degrees. */
  defaultHue?: number;
  /** Controlled harmony rule. */
  rule?: HarmonyRule;
  /** Initial uncontrolled harmony rule. */
  defaultRule?: HarmonyRule;
  /** Fired whenever the base hue or harmony rule changes. */
  onChange?: (next: ColorHarmonyValue) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('color-harmony-spectrum-wheel');

export const HARMONY_RULES: ReadonlyArray<HarmonyRule> = [
  'Complementary',
  'Analogous',
  'Triadic',
  'Split-Complementary',
];

const WHEEL_SEGMENTS: ReadonlyArray<{ startDeg: number; strokeClass: string }> = [
  { startDeg: 0, strokeClass: 'stroke-red-500' },
  { startDeg: 30, strokeClass: 'stroke-orange-500' },
  { startDeg: 60, strokeClass: 'stroke-yellow-400' },
  { startDeg: 90, strokeClass: 'stroke-lime-500' },
  { startDeg: 120, strokeClass: 'stroke-emerald-500' },
  { startDeg: 150, strokeClass: 'stroke-teal-500' },
  { startDeg: 180, strokeClass: 'stroke-cyan-400' },
  { startDeg: 210, strokeClass: 'stroke-sky-500' },
  { startDeg: 240, strokeClass: 'stroke-blue-500' },
  { startDeg: 270, strokeClass: 'stroke-indigo-500' },
  { startDeg: 300, strokeClass: 'stroke-violet-500' },
  { startDeg: 330, strokeClass: 'stroke-fuchsia-500' },
];

export function computeHarmonyAngles(baseHue: number, rule: HarmonyRule): ReadonlyArray<number> {
  const norm = ((Math.round(baseHue) % 360) + 360) % 360;
  switch (rule) {
    case 'Complementary':
      return [norm, (norm + 180) % 360];
    case 'Analogous':
      return [(norm + 330) % 360, norm, (norm + 30) % 360];
    case 'Triadic':
      return [norm, (norm + 120) % 360, (norm + 240) % 360];
    case 'Split-Complementary':
      return [norm, (norm + 150) % 360, (norm + 210) % 360];
  }
}

function polarToCartesian(cxPos: number, cyPos: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cxPos + radius * Math.cos(rad),
    y: cyPos + radius * Math.sin(rad),
  };
}

function describeArc(cxPos: number, cyPos: number, radius: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cxPos, cyPos, radius, endAngle);
  const end = polarToCartesian(cxPos, cyPos, radius, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function ColorHarmonySpectrumWheelInner({
  baseHue: controlledHue,
  defaultHue = 210,
  rule: controlledRule,
  defaultRule = 'Triadic',
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ColorHarmonySpectrumWheelProps) {
  const override = useComponentOverride('ColorHarmonySpectrumWheel');
  const [internalHue, setInternalHue] = useState(defaultHue);
  const [internalRule, setInternalRule] = useState<HarmonyRule>(defaultRule);

  const currentHue = controlledHue ?? internalHue;
  const currentRule = controlledRule ?? internalRule;
  const angles = computeHarmonyAngles(currentHue, currentRule);

  const emitChange = (nextHue: number, nextRule: HarmonyRule) => {
    onChange?.({
      baseHue: nextHue,
      rule: nextRule,
      angles: computeHarmonyAngles(nextHue, nextRule),
    });
  };

  const handleHueChange = (nextHue: number) => {
    if (controlledHue === undefined) {
      setInternalHue(nextHue);
    }
    emitChange(nextHue, currentRule);
  };

  const handleRuleChange = (nextRule: HarmonyRule) => {
    if (controlledRule === undefined) {
      setInternalRule(nextRule);
    }
    emitChange(currentHue, nextRule);
  };

  const merged = mergeProps({
    themeTarget: themeProps('ColorHarmonySpectrumWheel', { rule: currentRule, baseHue: currentHue }),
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
          <Compass className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Harmony Spectrum Wheel
          </span>
        </div>
        <span className="font-mono text-xs font-semibold" style={STYLE_PRIMARY_MAIN}>
          {currentRule}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Color harmony rule">
        {HARMONY_RULES.map((r) => {
          const active = currentRule === r;
          return (
            <button
              key={r}
              type="button"
              aria-pressed={active}
              onClick={() => handleRuleChange(r)}
              className={cx(
                'h-7 px-2.5 rounded-lg text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2',
                active ? 'shadow-sm' : 'prism-chip'
              )}
              style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
            >
              {r}
            </button>
          );
        })}
      </div>

      <div className="flex justify-center py-1">
        <svg
          viewBox="0 0 180 180"
          className="w-44 h-44 block prism-contain-box"
          role="img"
          aria-label={`Color harmony wheel showing ${currentRule} angles ${angles.join('°, ')}°`}
        >
          {WHEEL_SEGMENTS.map((seg) => (
            <path
              key={seg.startDeg}
              d={describeArc(90, 90, 70, seg.startDeg, seg.startDeg + 30.5)}
              fill="none"
              strokeWidth={16}
              className={seg.strokeClass}
            />
          ))}

          <circle
            cx={90}
            cy={90}
            r={5}
            className="fill-current"
            style={STYLE_TEXT_PRIMARY}
          />

          {angles.map((angle) => {
            const tip = polarToCartesian(90, 90, 70, angle);
            const isPrimary = angle === ((Math.round(currentHue) % 360) + 360) % 360;
            return (
              <g key={`arm-${angle}`}>
                <line
                  x1={90}
                  y1={90}
                  x2={tip.x}
                  y2={tip.y}
                  strokeWidth={isPrimary ? 2.5 : 1.75}
                  className="stroke-current"
                  style={isPrimary ? STYLE_PRIMARY_MAIN : STYLE_TEXT_PRIMARY}
                />
                <circle
                  cx={tip.x}
                  cy={tip.y}
                  r={isPrimary ? 7 : 5}
                  strokeWidth={2}
                  className="fill-current stroke-current"
                  style={isPrimary ? STYLE_PRIMARY_MAIN : STYLE_TEXT_PRIMARY}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <label className="flex items-center gap-2 text-xs">
        <span className="w-16 font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
          Base Hue
        </span>
        <input
          type="range"
          aria-label="Base hue rotation"
          min={0}
          max={359}
          value={currentHue}
          onChange={(e) => handleHueChange(Number(e.target.value))}
          className="flex-1 min-w-0 accent-current cursor-pointer focus-visible:outline-none"
          style={STYLE_PRIMARY_MAIN}
        />
        <span className="font-mono w-10 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
          {currentHue}°
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-1.5" aria-label="Computed harmonic hue angles">
        {angles.map((angle, idx) => (
          <span
            key={`chip-${angle}`}
            className="prism-chip px-2 py-1 rounded-lg font-mono text-xs border"
            style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
          >
            H{idx + 1}: {angle}°
          </span>
        ))}
      </div>
    </div>
  );
}

export const ColorHarmonySpectrumWheel = /*#__PURE__*/ memoWithDisplayName(
  ColorHarmonySpectrumWheelInner,
  'ColorHarmonySpectrumWheel'
);
