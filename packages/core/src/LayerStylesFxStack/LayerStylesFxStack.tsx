'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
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

export type LayerFxId =
  | 'bevel-emboss'
  | 'stroke'
  | 'inner-glow'
  | 'outer-glow'
  | 'drop-shadow'
  | 'gradient-overlay';

export type LayerFxBlendMode = 'normal' | 'multiply' | 'screen' | 'overlay' | 'soft-light';

export interface LayerFxItem {
  id: LayerFxId;
  label: string;
  enabled: boolean;
  angle: number;
  opacity: number;
  blendMode: LayerFxBlendMode;
}

type LayerStylesFxStackBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange' | 'defaultValue'>;

export interface LayerStylesFxStackProps extends LayerStylesFxStackBaseProps {
  /** Initial FX stack configuration. */
  defaultEffects?: ReadonlyArray<LayerFxItem>;
  /** Fired whenever an effect is toggled or its angle, opacity, or blend mode changes. */
  onChange?: (effects: ReadonlyArray<LayerFxItem>) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('layer-styles-fx-stack');

const BLEND_MODES: ReadonlyArray<LayerFxBlendMode> = ['normal', 'multiply', 'screen', 'overlay', 'soft-light'];

const DEFAULT_EFFECTS: ReadonlyArray<LayerFxItem> = [
  { id: 'bevel-emboss', label: 'Bevel & Emboss', enabled: false, angle: 120, opacity: 75, blendMode: 'overlay' },
  { id: 'stroke', label: 'Stroke', enabled: true, angle: 0, opacity: 100, blendMode: 'normal' },
  { id: 'inner-glow', label: 'Inner Glow', enabled: false, angle: 90, opacity: 60, blendMode: 'screen' },
  { id: 'outer-glow', label: 'Outer Glow', enabled: false, angle: 90, opacity: 65, blendMode: 'screen' },
  { id: 'drop-shadow', label: 'Drop Shadow', enabled: true, angle: 135, opacity: 45, blendMode: 'multiply' },
  { id: 'gradient-overlay', label: 'Gradient Overlay', enabled: false, angle: 90, opacity: 80, blendMode: 'soft-light' },
];

function LayerStylesFxStackInner({
  defaultEffects = DEFAULT_EFFECTS,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: LayerStylesFxStackProps) {
  const override = useComponentOverride('LayerStylesFxStack');
  const [effects, setEffects] = useState<ReadonlyArray<LayerFxItem>>(() =>
    defaultEffects.map((item) => ({ ...item }))
  );
  const [selectedId, setSelectedId] = useState<LayerFxId>(defaultEffects[0]?.id ?? 'bevel-emboss');

  const updateEffect = (id: LayerFxId, patch: Partial<LayerFxItem>) => {
    const next = effects.map((fx) => (fx.id === id ? { ...fx, ...patch } : fx));
    setEffects(next);
    onChange?.(next);
  };

  const activeEffect = effects.find((fx) => fx.id === selectedId) ?? effects[0];
  const enabledCount = effects.filter((fx) => fx.enabled).length;

  const merged = mergeProps({
    themeTarget: themeProps('LayerStylesFxStack', { enabledCount }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-md'),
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
            Layer Styles FX
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md border" style={STYLE_BORDER_DIVIDER}>
          {enabledCount} / {effects.length} active
        </span>
      </div>

      <div role="list" aria-label="Layer style effects" className="flex flex-col gap-1.5">
        {effects.map((fx) => {
          const isSelected = activeEffect?.id === fx.id;
          return (
            <div
              key={fx.id}
              role="listitem"
              className="prism-chip rounded-xl px-2.5 py-1.5 border flex items-center justify-between gap-2"
              style={isSelected ? STYLE_BADGE_PRIMARY : STYLE_BORDER_DIVIDER}
            >
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  aria-label={`Enable ${fx.label}`}
                  checked={fx.enabled}
                  onChange={(e) => {
                    setSelectedId(fx.id);
                    updateEffect(fx.id, { enabled: e.target.checked });
                  }}
                  className="cursor-pointer"
                />
                <span className="font-medium select-none">{fx.label}</span>
              </label>

              <button
                type="button"
                aria-label={`Inspect ${fx.label}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(fx.id)}
                className="text-[11px] font-mono px-2 py-0.5 rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2"
              >
                {fx.opacity}% · {fx.blendMode}
              </button>
            </div>
          );
        })}
      </div>

      {activeEffect && (
        <div
          aria-label={`${activeEffect.label} parameters`}
          className="pt-3 border-t flex flex-col gap-2.5"
          style={STYLE_BORDER_DIVIDER}
        >
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>
              {activeEffect.label}
            </span>
            <span className="font-mono text-[11px]" style={STYLE_TEXT_SECONDARY}>
              {activeEffect.enabled ? 'Enabled' : 'Bypassed'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1 text-xs">
              <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
                Angle ({activeEffect.angle}deg)
              </span>
              <input
                type="range"
                aria-label="Effect angle"
                min={0}
                max={360}
                value={activeEffect.angle}
                onChange={(e) => updateEffect(activeEffect.id, { angle: Number(e.target.value) })}
                className="w-full cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-1 text-xs">
              <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
                Opacity ({activeEffect.opacity}%)
              </span>
              <input
                type="range"
                aria-label="Effect opacity"
                min={0}
                max={100}
                value={activeEffect.opacity}
                onChange={(e) => updateEffect(activeEffect.id, { opacity: Number(e.target.value) })}
                className="w-full cursor-pointer"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
              Blend Mode
            </span>
            <select
              aria-label="Effect blend mode"
              value={activeEffect.blendMode}
              onChange={(e) => updateEffect(activeEffect.id, { blendMode: e.target.value as LayerFxBlendMode })}
              className="prism-chip h-8 px-2.5 rounded-xl text-xs capitalize border cursor-pointer focus-visible:outline-none focus-visible:ring-2"
              style={STYLE_BORDER_DIVIDER}
            >
              {BLEND_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
    </div>
  );
}

export const LayerStylesFxStack = /*#__PURE__*/ memoWithDisplayName(
  LayerStylesFxStackInner,
  'LayerStylesFxStack'
);
