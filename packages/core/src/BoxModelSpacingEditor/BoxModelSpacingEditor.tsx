'use client';

import { useState } from 'react';
import { Link2, Unlink2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import { STYLE_BORDER_DIVIDER, STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SpacingSide = 'top' | 'right' | 'bottom' | 'left';

export interface BoxSpacingValues {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface BoxModelSpacing {
  margin: BoxSpacingValues;
  padding: BoxSpacingValues;
}

type BoxModelBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface BoxModelSpacingEditorProps extends BoxModelBaseProps {
  /** Controlled margin & padding values (px). */
  value?: BoxModelSpacing;
  /** Initial margin & padding values when uncontrolled. */
  defaultValue?: BoxModelSpacing;
  /** Fired whenever margin or padding changes. */
  onChange?: (next: BoxModelSpacing) => void;
  /** Maximum spacing in pixels (default 160). */
  maxPx?: number;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('box-model-spacing-editor');
const DEFAULT_SPACING: BoxModelSpacing = {
  margin: { top: 16, right: 16, bottom: 16, left: 16 },
  padding: { top: 24, right: 24, bottom: 24, left: 24 },
};

function BoxModelSpacingEditorInner({
  value: controlledValue,
  defaultValue = DEFAULT_SPACING,
  onChange,
  maxPx = 160,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: BoxModelSpacingEditorProps) {
  const override = useComponentOverride('BoxModelSpacingEditor');
  const [internalValue, setInternalValue] = useState<BoxModelSpacing>(defaultValue);
  const [marginLinked, setMarginLinked] = useState<boolean>(true);
  const [paddingLinked, setPaddingLinked] = useState<boolean>(true);

  const spacing = controlledValue ?? internalValue;

  const updateLayer = (layer: 'margin' | 'padding', side: SpacingSide, rawValue: string) => {
    const parsed = clampNumber(Number(rawValue), 0, maxPx, 0);
    const linked = layer === 'margin' ? marginLinked : paddingLinked;
    const nextSideValues: BoxSpacingValues = linked
      ? { top: parsed, right: parsed, bottom: parsed, left: parsed }
      : { ...spacing[layer], [side]: parsed };
    const next: BoxModelSpacing = {
      ...spacing,
      [layer]: nextSideValues,
    };
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('BoxModelSpacingEditor', { marginLinked, paddingLinked }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  const renderInput = (layer: 'margin' | 'padding', side: SpacingSide) => (
    <input
      type="number"
      min={0}
      max={maxPx}
      aria-label={`${layer} ${side}`}
      value={spacing[layer][side]}
      onChange={(e) => updateLayer(layer, side, e.target.value)}
      className="prism-input prism-focus-ring w-12 px-1.5 py-0.5 rounded-md text-center font-mono text-[11px] tabular-nums"
      style={STYLE_TEXT_PRIMARY}
    />
  );

  return (
    <div ref={ref} role="region" aria-label="Box Model Spacing Editor" {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
          Box Model Spacing (px)
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-pressed={marginLinked}
            onClick={() => setMarginLinked((prev) => !prev)}
            className={cx(
              'prism-focus-ring px-2 py-0.5 rounded-full text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer',
              marginLinked ? 'prism-btn-primary' : 'prism-btn-secondary'
            )}
          >
            {marginLinked ? <Link2 aria-hidden="true" className="w-3 h-3" /> : <Unlink2 aria-hidden="true" className="w-3 h-3" />}
            <span>Margin {marginLinked ? 'Linked' : 'Split'}</span>
          </button>
          <button
            type="button"
            aria-pressed={paddingLinked}
            onClick={() => setPaddingLinked((prev) => !prev)}
            className={cx(
              'prism-focus-ring px-2 py-0.5 rounded-full text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer',
              paddingLinked ? 'prism-btn-primary' : 'prism-btn-secondary'
            )}
          >
            {paddingLinked ? <Link2 aria-hidden="true" className="w-3 h-3" /> : <Unlink2 aria-hidden="true" className="w-3 h-3" />}
            <span>Padding {paddingLinked ? 'Linked' : 'Split'}</span>
          </button>
        </div>
      </div>

      {/* Concentric Margin Frame */}
      <div className="prism-well rounded-xl p-3 border border-dashed flex flex-col items-center gap-2" style={STYLE_BORDER_DIVIDER}>
        <div className="w-full flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Margin
          </span>
          {renderInput('margin', 'top')}
          <span className="w-10" aria-hidden="true" />
        </div>

        <div className="w-full flex items-center justify-between gap-2">
          {renderInput('margin', 'left')}

          {/* Concentric Padding Frame */}
          <div className="prism-crystal flex-1 rounded-xl p-2.5 border flex flex-col items-center gap-2" style={STYLE_BORDER_DIVIDER}>
            <div className="w-full flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
                Padding
              </span>
              {renderInput('padding', 'top')}
              <span className="w-10" aria-hidden="true" />
            </div>

            <div className="w-full flex items-center justify-between gap-2">
              {renderInput('padding', 'left')}
              <div className="prism-well flex-1 rounded-lg py-2 px-3 text-center text-[11px] font-mono" style={STYLE_TEXT_PRIMARY}>
                Content
              </div>
              {renderInput('padding', 'right')}
            </div>

            <div>{renderInput('padding', 'bottom')}</div>
          </div>

          {renderInput('margin', 'right')}
        </div>

        <div>{renderInput('margin', 'bottom')}</div>
      </div>
    </div>
  );
}

export const BoxModelSpacingEditor = /*#__PURE__*/ memoWithDisplayName(
  BoxModelSpacingEditorInner,
  'BoxModelSpacingEditor'
);
