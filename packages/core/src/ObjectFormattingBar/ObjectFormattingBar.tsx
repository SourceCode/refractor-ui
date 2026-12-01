'use client';

import { useState } from 'react';
import { AlignCenter, AlignLeft, AlignRight, ChevronDown } from 'lucide-react';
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

export type ObjectTextAlign = 'left' | 'center' | 'right';

export type ObjectToneToken =
  | 'transparent'
  | 'white'
  | 'slate'
  | 'sky'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'violet';

export type ObjectStylePresetId = 'glass-card' | 'wireframe' | 'highlight' | 'callout';

export interface ObjectFormattingValue {
  fontFamily: string;
  fontSize: number;
  textAlign: ObjectTextAlign;
  fillTone: ObjectToneToken;
  borderTone: ObjectToneToken;
  lineWeight: number;
  opacity: number;
}

type ObjectFormattingBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface ObjectFormattingBarProps extends ObjectFormattingBarBaseProps {
  /** Controlled formatting value. */
  value?: ObjectFormattingValue;
  /** Initial formatting value when uncontrolled. */
  defaultValue?: Partial<ObjectFormattingValue>;
  /** Fired whenever any formatting property changes. */
  onChange?: (next: ObjectFormattingValue) => void;
  /** Fired when a quick-style preset is applied. */
  onPresetApply?: (presetId: ObjectStylePresetId, next: ObjectFormattingValue) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('object-formatting-bar');

export const DEFAULT_OBJECT_FORMATTING: Readonly<ObjectFormattingValue> = Object.freeze({
  fontFamily: 'Inter',
  fontSize: 14,
  textAlign: 'left',
  fillTone: 'sky',
  borderTone: 'slate',
  lineWeight: 2,
  opacity: 100,
});

const FONT_FAMILIES: ReadonlyArray<string> = [
  'Inter',
  'JetBrains Mono',
  'Space Grotesk',
  'Georgia',
  'System UI',
];

const ALIGNMENTS: ReadonlyArray<ObjectTextAlign> = ['left', 'center', 'right'];

interface ToneSwatch {
  token: ObjectToneToken;
  label: string;
  swatchClass: string;
}

const TONE_SWATCHES: ReadonlyArray<ToneSwatch> = [
  { token: 'transparent', label: 'None', swatchClass: 'bg-transparent border-dashed' },
  { token: 'white', label: 'White', swatchClass: 'bg-white' },
  { token: 'slate', label: 'Slate', swatchClass: 'bg-slate-800' },
  { token: 'sky', label: 'Sky', swatchClass: 'bg-sky-500' },
  { token: 'emerald', label: 'Emerald', swatchClass: 'bg-emerald-500' },
  { token: 'amber', label: 'Amber', swatchClass: 'bg-amber-500' },
  { token: 'rose', label: 'Rose', swatchClass: 'bg-rose-500' },
  { token: 'violet', label: 'Violet', swatchClass: 'bg-violet-500' },
];

interface QuickStylePreset {
  id: ObjectStylePresetId;
  label: string;
  patch: Partial<ObjectFormattingValue>;
}

const QUICK_PRESETS: ReadonlyArray<QuickStylePreset> = [
  { id: 'glass-card', label: 'Glass', patch: { fillTone: 'white', borderTone: 'sky', lineWeight: 1, opacity: 85 } },
  { id: 'wireframe', label: 'Wire', patch: { fillTone: 'transparent', borderTone: 'slate', lineWeight: 2, opacity: 100 } },
  { id: 'highlight', label: 'Highlight', patch: { fillTone: 'amber', borderTone: 'amber', lineWeight: 2, opacity: 90 } },
  { id: 'callout', label: 'Callout', patch: { fillTone: 'violet', borderTone: 'white', lineWeight: 2, opacity: 95 } },
];

function renderAlignIcon(align: ObjectTextAlign) {
  switch (align) {
    case 'left':
      return <AlignLeft className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'center':
      return <AlignCenter className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'right':
      return <AlignRight className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
  }
}

function ObjectFormattingBarInner({
  value: controlledValue,
  defaultValue,
  onChange,
  onPresetApply,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ObjectFormattingBarProps) {
  const override = useComponentOverride('ObjectFormattingBar');
  const [internalValue, setInternalValue] = useState<ObjectFormattingValue>(() => ({
    ...DEFAULT_OBJECT_FORMATTING,
    ...defaultValue,
  }));
  const [activePreset, setActivePreset] = useState<ObjectStylePresetId | null>(null);

  const current = controlledValue ?? internalValue;

  const updateField = <K extends keyof ObjectFormattingValue>(
    key: K,
    val: ObjectFormattingValue[K]
  ) => {
    const next: ObjectFormattingValue = { ...current, [key]: val };
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    setActivePreset(null);
    onChange?.(next);
  };

  const applyPreset = (preset: QuickStylePreset) => {
    const next: ObjectFormattingValue = { ...current, ...preset.patch };
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    setActivePreset(preset.id);
    onChange?.(next);
    onPresetApply?.(preset.id, next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('ObjectFormattingBar', { align: current.textAlign }),
    baseClassName: cx(
      ROOT_CLASS,
      'prism-slab rounded-2xl px-3 py-2 flex flex-wrap items-center gap-3 border'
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
      role="toolbar"
      aria-label="Object formatting bar"
      {...rest}
      {...merged}
      style={{ ...STYLE_BORDER_DIVIDER, ...merged.style }}
    >
      <label className="prism-chip h-7 rounded-lg px-2 inline-flex items-center gap-1 border" style={STYLE_BORDER_DIVIDER}>
        <span className="relative inline-flex items-center h-full">
          <select
            aria-label="Font family"
            value={current.fontFamily}
            onChange={(e) => updateField('fontFamily', e.target.value)}
            className="appearance-none bg-transparent text-xs font-medium pr-4 focus-visible:outline-none cursor-pointer"
            style={STYLE_TEXT_PRIMARY}
          >
            {FONT_FAMILIES.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="w-3 h-3 pointer-events-none shrink-0 absolute right-0 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
            style={STYLE_TEXT_SECONDARY}
          />
        </span>
      </label>

      <label className="flex items-center gap-1 text-xs">
        <span className="sr-only">Font size</span>
        <input
          type="number"
          aria-label="Font size"
          min={8}
          max={144}
          value={current.fontSize}
          onChange={(e) => updateField('fontSize', Number(e.target.value))}
          className="prism-chip w-14 h-7 px-2 rounded-lg text-xs font-mono border focus-visible:outline-none"
          style={STYLE_BORDER_DIVIDER}
        />
      </label>

      <div className="flex items-center gap-1" role="group" aria-label="Text alignment">
        {ALIGNMENTS.map((align) => {
          const active = current.textAlign === align;
          return (
            <button
              key={align}
              type="button"
              aria-label={`Align ${align}`}
              aria-pressed={active}
              onClick={() => updateField('textAlign', align)}
              className={cx(
                'h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2',
                active ? 'shadow-sm' : 'prism-chip'
              )}
              style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
            >
              {renderAlignIcon(align)}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5 pl-2 border-l" style={STYLE_BORDER_DIVIDER} role="group" aria-label="Fill tone">
        <span className="text-xs font-medium" style={STYLE_TEXT_SECONDARY}>
          Fill
        </span>
        {TONE_SWATCHES.map((swatch) => {
          const selected = current.fillTone === swatch.token;
          return (
            <button
              key={swatch.token}
              type="button"
              aria-label={`Fill tone ${swatch.label}`}
              aria-pressed={selected}
              onClick={() => updateField('fillTone', swatch.token)}
              className={cx(
                'w-4 h-4 rounded-full border cursor-pointer focus-visible:outline-none focus-visible:ring-2',
                swatch.swatchClass,
                selected ? 'ring-2 ring-offset-1 scale-110' : 'opacity-80 hover:opacity-100'
              )}
              style={STYLE_BORDER_DIVIDER}
            />
          );
        })}
      </div>

      <div className="flex items-center gap-1.5 pl-2 border-l" style={STYLE_BORDER_DIVIDER} role="group" aria-label="Border tone">
        <span className="text-xs font-medium" style={STYLE_TEXT_SECONDARY}>
          Border
        </span>
        {TONE_SWATCHES.map((swatch) => {
          const selected = current.borderTone === swatch.token;
          return (
            <button
              key={swatch.token}
              type="button"
              aria-label={`Border tone ${swatch.label}`}
              aria-pressed={selected}
              onClick={() => updateField('borderTone', swatch.token)}
              className={cx(
                'w-4 h-4 rounded-full border cursor-pointer focus-visible:outline-none focus-visible:ring-2',
                swatch.swatchClass,
                selected ? 'ring-2 ring-offset-1 scale-110' : 'opacity-80 hover:opacity-100'
              )}
              style={STYLE_BORDER_DIVIDER}
            />
          );
        })}
      </div>

      <label className="flex items-center gap-1.5 text-xs pl-2 border-l" style={STYLE_BORDER_DIVIDER}>
        <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
          Stroke
        </span>
        <input
          type="number"
          aria-label="Line weight"
          min={0}
          max={24}
          step={0.5}
          value={current.lineWeight}
          onChange={(e) => updateField('lineWeight', Number(e.target.value))}
          className="prism-chip w-14 h-7 px-2 rounded-lg text-xs font-mono border focus-visible:outline-none"
          style={STYLE_BORDER_DIVIDER}
        />
      </label>

      <label className="flex items-center gap-1.5 text-xs">
        <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
          Opacity
        </span>
        <input
          type="range"
          aria-label="Object opacity"
          min={0}
          max={100}
          value={current.opacity}
          onChange={(e) => updateField('opacity', Number(e.target.value))}
          className="w-20 accent-current cursor-pointer focus-visible:outline-none"
          style={STYLE_PRIMARY_MAIN}
        />
        <span className="font-mono text-xs w-9 text-right" style={STYLE_TEXT_PRIMARY}>
          {current.opacity}%
        </span>
      </label>

      <div className="flex items-center gap-1 pl-2 border-l" style={STYLE_BORDER_DIVIDER} role="group" aria-label="Quick style presets">
        {QUICK_PRESETS.map((preset) => {
          const isActive = activePreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => applyPreset(preset)}
              className={cx(
                'h-7 px-2 rounded-lg text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2',
                isActive ? 'shadow-sm' : 'prism-chip'
              )}
              style={isActive ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const ObjectFormattingBar = /*#__PURE__*/ memoWithDisplayName(
  ObjectFormattingBarInner,
  'ObjectFormattingBar'
);
