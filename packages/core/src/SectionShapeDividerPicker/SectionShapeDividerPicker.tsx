'use client';

import { useState } from 'react';
import { FlipVertical2, Waves } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type DividerEdgePosition = 'top' | 'bottom';
export type DividerShapeKind = 'wave' | 'diagonal' | 'curve' | 'notch';

export interface SectionShapeDividerConfig {
  edge: DividerEdgePosition;
  shape: DividerShapeKind;
  heightPx: number;
  flipped: boolean;
  strokeWidth: number;
}

type ShapeDividerBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface SectionShapeDividerPickerProps extends ShapeDividerBaseProps {
  /** Controlled divider configuration. */
  value?: SectionShapeDividerConfig;
  /** Initial divider configuration when uncontrolled. */
  defaultValue?: SectionShapeDividerConfig;
  /** Fired whenever divider shape, edge, height, flip, or stroke changes. */
  onChange?: (next: SectionShapeDividerConfig) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('section-shape-divider-picker');
const SHAPES: ReadonlyArray<DividerShapeKind> = /*#__PURE__*/ Object.freeze([
  'wave',
  'diagonal',
  'curve',
  'notch',
]);

const SHAPE_PATHS: Record<DividerShapeKind, string> = {
  wave: 'M0,40 C60,10 120,70 180,36 C240,4 280,58 320,30 L320,80 L0,80 Z',
  diagonal: 'M0,64 L320,12 L320,80 L0,80 Z',
  curve: 'M0,18 Q160,78 320,18 L320,80 L0,80 Z',
  notch: 'M0,24 L132,24 L160,64 L188,24 L320,24 L320,80 L0,80 Z',
};

const DEFAULT_CONFIG: SectionShapeDividerConfig = {
  edge: 'bottom',
  shape: 'wave',
  heightPx: 48,
  flipped: false,
  strokeWidth: 2,
};

function SectionShapeDividerPickerInner({
  value: controlledValue,
  defaultValue = DEFAULT_CONFIG,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SectionShapeDividerPickerProps) {
  const override = useComponentOverride('SectionShapeDividerPicker');
  const [internalValue, setInternalValue] = useState<SectionShapeDividerConfig>(defaultValue);

  const config = controlledValue ?? internalValue;

  const update = (patch: Partial<SectionShapeDividerConfig>) => {
    const next: SectionShapeDividerConfig = { ...config, ...patch };
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('SectionShapeDividerPicker', {
      edge: config.edge,
      shape: config.shape,
      flipped: config.flipped,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Section Shape Divider Picker" {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Waves aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Section Shape Divider
          </span>
        </div>

        <div role="group" aria-label="Divider edge" className="prism-well p-0.5 rounded-full inline-flex gap-0.5">
          {(['top', 'bottom'] as const).map((edge) => (
            <button
              key={edge}
              type="button"
              aria-pressed={config.edge === edge}
              onClick={() => update({ edge })}
              className={cx(
                'prism-focus-ring px-2.5 py-0.5 rounded-full text-[11px] capitalize cursor-pointer',
                config.edge === edge ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
              )}
            >
              {edge}
            </button>
          ))}
        </div>
      </div>

      {/* Live SVG Divider Preview */}
      <div className="prism-well rounded-xl overflow-hidden flex flex-col justify-end min-h-[88px]">
        <svg
          viewBox="0 0 320 80"
          preserveAspectRatio="none"
          aria-label={`${config.shape} divider preview`}
          className={cx(
            'w-full block prism-contain-box',
            config.flipped ? 'scale-x-[-1]' : '',
            config.edge === 'top' ? 'scale-y-[-1]' : ''
          )}
          style={{ height: `${config.heightPx}px` }}
        >
          <path
            d={SHAPE_PATHS[config.shape]}
            fill="var(--prism-primary-main)"
            fillOpacity={0.35}
            stroke="var(--prism-primary-main)"
            strokeWidth={config.strokeWidth}
          />
        </svg>
      </div>

      <div role="group" aria-label="Divider shapes" className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {SHAPES.map((shape) => (
          <button
            key={shape}
            type="button"
            aria-pressed={config.shape === shape}
            onClick={() => update({ shape })}
            className={cx(
              'prism-focus-ring px-2.5 py-1.5 rounded-xl text-xs capitalize cursor-pointer',
              config.shape === shape ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
            )}
          >
            {shape}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-center">
        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>Height ({config.heightPx}px)</span>
          <input
            type="range"
            min={24}
            max={96}
            step={4}
            aria-label="Divider height"
            value={config.heightPx}
            onChange={(e) => update({ heightPx: Number(e.target.value) })}
            className="prism-focus-ring w-full cursor-pointer"
          />
        </label>

        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>Stroke ({config.strokeWidth}px)</span>
          <input
            type="range"
            min={0}
            max={6}
            step={1}
            aria-label="Divider stroke width"
            value={config.strokeWidth}
            onChange={(e) => update({ strokeWidth: Number(e.target.value) })}
            className="prism-focus-ring w-full cursor-pointer"
          />
        </label>

        <button
          type="button"
          aria-pressed={config.flipped}
          onClick={() => update({ flipped: !config.flipped })}
          className={cx(
            'prism-focus-ring px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer',
            config.flipped ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
          )}
        >
          <FlipVertical2 aria-hidden="true" className="w-3.5 h-3.5" />
          <span>{config.flipped ? 'Flipped' : 'Flip Edge'}</span>
        </button>
      </div>
    </div>
  );
}

export const SectionShapeDividerPicker = /*#__PURE__*/ memoWithDisplayName(
  SectionShapeDividerPickerInner,
  'SectionShapeDividerPicker'
);
