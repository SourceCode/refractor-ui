'use client';

import { useState } from 'react';
import { Check, Palette } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_BORDER_DIVIDER, STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SectionColorThemeId = 'lightest' | 'light' | 'bright' | 'dark' | 'darkest';

export interface PaletteSwatchSlot {
  id: string;
  label: string;
  tokenVar: string;
}

export interface SectionThemeVariant {
  id: SectionColorThemeId;
  label: string;
  surfaceVar: string;
  textVar: string;
  accentVar: string;
}

export interface ColorThemePaletteMatrixProps extends BaseProps<HTMLDivElement> {
  /** 5-color core palette swatches backed by CSS custom property tokens. */
  swatches?: ReadonlyArray<PaletteSwatchSlot>;
  /** Controlled active section theme assignment. */
  activeThemeId?: SectionColorThemeId;
  /** Initial active section theme when uncontrolled. */
  defaultActiveThemeId?: SectionColorThemeId;
  /** Fired when a section theme is assigned. */
  onAssignTheme?: (themeId: SectionColorThemeId) => void;
  /** Fired when a core swatch slot is clicked for editing. */
  onSelectSwatch?: (swatch: PaletteSwatchSlot) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('color-theme-palette-matrix');

const DEFAULT_SWATCHES: ReadonlyArray<PaletteSwatchSlot> = /*#__PURE__*/ Object.freeze([
  { id: 'lightest', label: 'Lightest', tokenVar: 'var(--prism-bg-start)' },
  { id: 'light', label: 'Surface', tokenVar: 'var(--prism-bg-mid)' },
  { id: 'accent', label: 'Accent', tokenVar: 'var(--prism-primary-main)' },
  { id: 'secondary', label: 'Secondary', tokenVar: 'var(--prism-secondary-main)' },
  { id: 'dark', label: 'Deep Ink', tokenVar: 'var(--prism-text-primary)' },
]);

const SECTION_THEMES: ReadonlyArray<SectionThemeVariant> = /*#__PURE__*/ Object.freeze([
  { id: 'lightest', label: 'Lightest 1', surfaceVar: 'var(--prism-bg-start)', textVar: 'var(--prism-text-primary)', accentVar: 'var(--prism-primary-main)' },
  { id: 'light', label: 'Light 2', surfaceVar: 'var(--prism-bg-mid)', textVar: 'var(--prism-text-primary)', accentVar: 'var(--prism-secondary-main)' },
  { id: 'bright', label: 'Bright Accent', surfaceVar: 'var(--prism-primary-main)', textVar: 'var(--prism-primary-contrast)', accentVar: 'var(--prism-bg-start)' },
  { id: 'dark', label: 'Dark 1', surfaceVar: 'var(--prism-bg-end)', textVar: 'var(--prism-text-primary)', accentVar: 'var(--prism-info-main)' },
  { id: 'darkest', label: 'Darkest 2', surfaceVar: 'var(--prism-secondary-dark)', textVar: 'var(--prism-primary-contrast)', accentVar: 'var(--prism-primary-light)' },
]);

function ColorThemePaletteMatrixInner({
  swatches = DEFAULT_SWATCHES,
  activeThemeId: controlledTheme,
  defaultActiveThemeId = 'lightest',
  onAssignTheme,
  onSelectSwatch,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ColorThemePaletteMatrixProps) {
  const override = useComponentOverride('ColorThemePaletteMatrix');
  const [internalTheme, setInternalTheme] = useState<SectionColorThemeId>(defaultActiveThemeId);
  const [selectedSwatchId, setSelectedSwatchId] = useState<string>(swatches[2]?.id ?? '');

  const activeTheme = controlledTheme ?? internalTheme;

  const handleAssign = (id: SectionColorThemeId) => {
    if (controlledTheme === undefined) setInternalTheme(id);
    onAssignTheme?.(id);
  };

  const handleSwatchClick = (swatch: PaletteSwatchSlot) => {
    setSelectedSwatchId(swatch.id);
    onSelectSwatch?.(swatch);
  };

  const merged = mergeProps({
    themeTarget: themeProps('ColorThemePaletteMatrix', { activeTheme }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Color Theme Palette Matrix" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Palette aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            5-Color Palette & Section Themes
          </span>
        </div>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          Active: {activeTheme}
        </span>
      </div>

      {/* 5-color core palette row */}
      <div role="group" aria-label="Core 5-color palette" className="grid grid-cols-5 gap-2">
        {swatches.map((swatch) => {
          const isSelected = selectedSwatchId === swatch.id;
          return (
            <button
              key={swatch.id}
              type="button"
              aria-pressed={isSelected}
              aria-label={`Palette swatch ${swatch.label}`}
              onClick={() => handleSwatchClick(swatch)}
              className={cx(
                'prism-focus-ring prism-well rounded-xl p-2 flex flex-col items-center gap-1.5 cursor-pointer border',
                isSelected ? 'ring-2 ring-[var(--prism-primary-main)]' : ''
              )}
              style={STYLE_BORDER_DIVIDER}
            >
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full border shadow-sm"
                style={{ backgroundColor: swatch.tokenVar, borderColor: 'var(--prism-divider)' }}
              />
              <span className="text-[10px] font-medium truncate max-w-full" style={STYLE_TEXT_PRIMARY}>
                {swatch.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Generated coordinated section theme matrix */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] font-semibold" style={STYLE_TEXT_SECONDARY}>
          Assign Section Theme
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {SECTION_THEMES.map((variant) => {
            const isActive = activeTheme === variant.id;
            return (
              <button
                key={variant.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleAssign(variant.id)}
                className={cx(
                  'prism-focus-ring rounded-xl p-2.5 text-left flex flex-col justify-between gap-2 border cursor-pointer',
                  isActive ? 'ring-2 ring-[var(--prism-primary-main)]' : ''
                )}
                style={{
                  backgroundColor: variant.surfaceVar,
                  color: variant.textVar,
                  borderColor: 'var(--prism-divider)',
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-semibold truncate">{variant.label}</span>
                  {isActive ? <Check aria-hidden="true" className="w-3.5 h-3.5 shrink-0" /> : null}
                </div>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-10 rounded-full"
                  style={{ backgroundColor: variant.accentVar }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export const ColorThemePaletteMatrix = /*#__PURE__*/ memoWithDisplayName(
  ColorThemePaletteMatrixInner,
  'ColorThemePaletteMatrix'
);
