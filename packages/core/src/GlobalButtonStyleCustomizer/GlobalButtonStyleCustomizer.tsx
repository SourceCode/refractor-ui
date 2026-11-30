'use client';

import { useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type ButtonTierKey = 'primary' | 'secondary' | 'tertiary';
export type ButtonShapeStyle = 'pill' | 'square' | 'underline';
export type ButtonHoverFill = 'solid' | 'tint' | 'outline';
export type FormFieldVisualStyle = 'glass' | 'bordered' | 'underline';

export interface GlobalButtonStyleConfig {
  tier: ButtonTierKey;
  shape: ButtonShapeStyle;
  borderWeightPx: number;
  hoverFill: ButtonHoverFill;
  formFieldStyle: FormFieldVisualStyle;
}

type ButtonStyleBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface GlobalButtonStyleCustomizerProps extends ButtonStyleBaseProps {
  /** Controlled button & form style config. */
  value?: GlobalButtonStyleConfig;
  /** Initial config when uncontrolled. */
  defaultValue?: GlobalButtonStyleConfig;
  /** Fired when any button or form field style changes. */
  onChange?: (next: GlobalButtonStyleConfig) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('global-button-style-customizer');
const TIERS: ReadonlyArray<ButtonTierKey> = /*#__PURE__*/ Object.freeze(['primary', 'secondary', 'tertiary']);
const SHAPES: ReadonlyArray<ButtonShapeStyle> = /*#__PURE__*/ Object.freeze(['pill', 'square', 'underline']);
const HOVER_FILLS: ReadonlyArray<ButtonHoverFill> = /*#__PURE__*/ Object.freeze(['solid', 'tint', 'outline']);
const FIELD_STYLES: ReadonlyArray<FormFieldVisualStyle> = /*#__PURE__*/ Object.freeze(['glass', 'bordered', 'underline']);

const DEFAULT_CONFIG: GlobalButtonStyleConfig = {
  tier: 'primary',
  shape: 'pill',
  borderWeightPx: 1,
  hoverFill: 'solid',
  formFieldStyle: 'glass',
};

function GlobalButtonStyleCustomizerInner({
  value: controlledValue,
  defaultValue = DEFAULT_CONFIG,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: GlobalButtonStyleCustomizerProps) {
  const override = useComponentOverride('GlobalButtonStyleCustomizer');
  const [internalValue, setInternalValue] = useState<GlobalButtonStyleConfig>(defaultValue);

  const config = controlledValue ?? internalValue;

  const update = (patch: Partial<GlobalButtonStyleConfig>) => {
    const next: GlobalButtonStyleConfig = { ...config, ...patch };
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('GlobalButtonStyleCustomizer', {
      tier: config.tier,
      shape: config.shape,
      formFieldStyle: config.formFieldStyle,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  const shapeClass =
    config.shape === 'pill'
      ? 'rounded-full'
      : config.shape === 'square'
        ? 'rounded-md'
        : 'rounded-none border-x-0 border-t-0';

  return (
    <div ref={ref} role="region" aria-label="Global Button Style Customizer" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MousePointerClick aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Global Button & Form Styles
          </span>
        </div>
        <div role="tablist" aria-label="Button tier" className="prism-well p-0.5 rounded-full inline-flex gap-0.5">
          {TIERS.map((tier) => (
            <button
              key={tier}
              type="button"
              role="tab"
              aria-selected={config.tier === tier}
              onClick={() => update({ tier })}
              className={cx(
                'prism-focus-ring px-2.5 py-0.5 rounded-full text-[11px] capitalize cursor-pointer',
                config.tier === tier ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
              )}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Live Preview Stage */}
      <div className="prism-well rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          className={cx(
            'prism-focus-ring px-4 py-1.5 text-xs font-semibold cursor-pointer',
            config.tier === 'primary' ? 'prism-btn-primary' : 'prism-btn-secondary',
            shapeClass
          )}
          style={{ borderWidth: `${config.borderWeightPx}px` }}
        >
          Preview {config.tier} CTA
        </button>

        <input
          type="text"
          readOnly
          aria-label="Form field style preview"
          value={`Field style: ${config.formFieldStyle}`}
          className={cx(
            'prism-input px-3 py-1.5 text-xs w-44',
            config.formFieldStyle === 'underline' ? 'rounded-none border-x-0 border-t-0' : 'rounded-lg'
          )}
          style={STYLE_TEXT_PRIMARY}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-medium" style={STYLE_TEXT_SECONDARY}>
            Button Shape
          </span>
          <div role="group" aria-label="Button shape" className="flex flex-wrap gap-1.5">
            {SHAPES.map((shape) => (
              <button
                key={shape}
                type="button"
                aria-pressed={config.shape === shape}
                onClick={() => update({ shape })}
                className={cx(
                  'prism-focus-ring px-2.5 py-1 rounded-full text-xs capitalize cursor-pointer',
                  config.shape === shape ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
                )}
              >
                {shape}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-medium" style={STYLE_TEXT_SECONDARY}>
            Hover Fill
          </span>
          <div role="group" aria-label="Hover fill style" className="flex flex-wrap gap-1.5">
            {HOVER_FILLS.map((fill) => (
              <button
                key={fill}
                type="button"
                aria-pressed={config.hoverFill === fill}
                onClick={() => update({ hoverFill: fill })}
                className={cx(
                  'prism-focus-ring px-2.5 py-1 rounded-full text-xs capitalize cursor-pointer',
                  config.hoverFill === fill ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
                )}
              >
                {fill}
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>Border Weight ({config.borderWeightPx}px)</span>
          <input
            type="range"
            min={0}
            max={4}
            step={1}
            aria-label="Button border weight"
            value={config.borderWeightPx}
            onChange={(e) => update({ borderWeightPx: Number(e.target.value) })}
            className="prism-focus-ring w-full cursor-pointer"
          />
        </label>

        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-medium" style={STYLE_TEXT_SECONDARY}>
            Form Field Style
          </span>
          <div role="group" aria-label="Form field style" className="flex flex-wrap gap-1.5">
            {FIELD_STYLES.map((fieldStyle) => (
              <button
                key={fieldStyle}
                type="button"
                aria-pressed={config.formFieldStyle === fieldStyle}
                onClick={() => update({ formFieldStyle: fieldStyle })}
                className={cx(
                  'prism-focus-ring px-2.5 py-1 rounded-full text-xs capitalize cursor-pointer',
                  config.formFieldStyle === fieldStyle ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
                )}
              >
                {fieldStyle}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export const GlobalButtonStyleCustomizer = /*#__PURE__*/ memoWithDisplayName(
  GlobalButtonStyleCustomizerInner,
  'GlobalButtonStyleCustomizer'
);
