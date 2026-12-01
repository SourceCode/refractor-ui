'use client';

import { useState } from 'react';
import { Contrast, RotateCcw } from 'lucide-react';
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

export type TonalRangeScope = 'Shadows' | 'Midtones' | 'Highlights';

export interface TonalBalanceTriple {
  cyanRed: number;
  magentaGreen: number;
  yellowBlue: number;
}

export interface ColorBalanceValue {
  activeRange: TonalRangeScope;
  Shadows: TonalBalanceTriple;
  Midtones: TonalBalanceTriple;
  Highlights: TonalBalanceTriple;
  preserveLuminosity: boolean;
}

type ColorBalanceSplitToningBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface ColorBalanceSplitToningProps extends ColorBalanceSplitToningBaseProps {
  /** Controlled color balance state. */
  value?: ColorBalanceValue;
  /** Initial uncontrolled color balance state. */
  defaultValue?: Partial<ColorBalanceValue>;
  /** Fired when any axis slider, tonal range scope, or luminosity option changes. */
  onChange?: (next: ColorBalanceValue) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('color-balance-split-toning');

const ZERO_TRIPLE: Readonly<TonalBalanceTriple> = Object.freeze({
  cyanRed: 0,
  magentaGreen: 0,
  yellowBlue: 0,
});

export const DEFAULT_COLOR_BALANCE: Readonly<ColorBalanceValue> = Object.freeze({
  activeRange: 'Midtones',
  Shadows: { ...ZERO_TRIPLE },
  Midtones: { ...ZERO_TRIPLE },
  Highlights: { ...ZERO_TRIPLE },
  preserveLuminosity: true,
});

const TONAL_SCOPES: ReadonlyArray<TonalRangeScope> = ['Shadows', 'Midtones', 'Highlights'];

function formatSigned(val: number): string {
  return val > 0 ? `+${val}` : `${val}`;
}

function ColorBalanceSplitToningInner({
  value: controlledValue,
  defaultValue,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ColorBalanceSplitToningProps) {
  const override = useComponentOverride('ColorBalanceSplitToning');
  const [internalValue, setInternalValue] = useState<ColorBalanceValue>(() => ({
    activeRange: defaultValue?.activeRange ?? DEFAULT_COLOR_BALANCE.activeRange,
    Shadows: { ...ZERO_TRIPLE, ...defaultValue?.Shadows },
    Midtones: { ...ZERO_TRIPLE, ...defaultValue?.Midtones },
    Highlights: { ...ZERO_TRIPLE, ...defaultValue?.Highlights },
    preserveLuminosity: defaultValue?.preserveLuminosity ?? DEFAULT_COLOR_BALANCE.preserveLuminosity,
  }));

  const current = controlledValue ?? internalValue;
  const activeTriple = current[current.activeRange];

  const commit = (next: ColorBalanceValue) => {
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const updateAxis = (axis: keyof TonalBalanceTriple, val: number) => {
    const scope = current.activeRange;
    commit({
      ...current,
      [scope]: {
        ...current[scope],
        [axis]: val,
      },
    });
  };

  const resetScope = () => {
    const scope = current.activeRange;
    commit({
      ...current,
      [scope]: { ...ZERO_TRIPLE },
    });
  };

  const merged = mergeProps({
    themeTarget: themeProps('ColorBalanceSplitToning', { activeRange: current.activeRange }),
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
          <Contrast className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Color Balance
          </span>
        </div>

        <button
          type="button"
          onClick={resetScope}
          className="prism-chip h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
          style={STYLE_TEXT_SECONDARY}
        >
          <RotateCcw className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Reset {current.activeRange}</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Tonal range scope">
        {TONAL_SCOPES.map((scope) => {
          const isActive = current.activeRange === scope;
          return (
            <button
              key={scope}
              type="button"
              aria-pressed={isActive}
              onClick={() => commit({ ...current, activeRange: scope })}
              className={cx(
                'h-8 rounded-xl text-xs font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2',
                isActive ? 'shadow-sm' : 'prism-chip'
              )}
              style={isActive ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
            >
              {scope}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-cyan-500">Cyan</span>
            <span className="font-mono" style={STYLE_TEXT_PRIMARY}>
              {formatSigned(activeTriple.cyanRed)}
            </span>
            <span className="font-medium text-red-500">Red</span>
          </div>
          <input
            type="range"
            aria-label="Cyan to Red balance"
            min={-100}
            max={100}
            value={activeTriple.cyanRed}
            onChange={(e) => updateAxis('cyanRed', Number(e.target.value))}
            className="w-full accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-fuchsia-500">Magenta</span>
            <span className="font-mono" style={STYLE_TEXT_PRIMARY}>
              {formatSigned(activeTriple.magentaGreen)}
            </span>
            <span className="font-medium text-emerald-500">Green</span>
          </div>
          <input
            type="range"
            aria-label="Magenta to Green balance"
            min={-100}
            max={100}
            value={activeTriple.magentaGreen}
            onChange={(e) => updateAxis('magentaGreen', Number(e.target.value))}
            className="w-full accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-yellow-500">Yellow</span>
            <span className="font-mono" style={STYLE_TEXT_PRIMARY}>
              {formatSigned(activeTriple.yellowBlue)}
            </span>
            <span className="font-medium text-blue-500">Blue</span>
          </div>
          <input
            type="range"
            aria-label="Yellow to Blue balance"
            min={-100}
            max={100}
            value={activeTriple.yellowBlue}
            onChange={(e) => updateAxis('yellowBlue', Number(e.target.value))}
            className="w-full accent-current cursor-pointer focus-visible:outline-none"
            style={STYLE_PRIMARY_MAIN}
          />
        </div>
      </div>

      <label
        className="flex items-center gap-2 pt-2 border-t text-xs cursor-pointer"
        style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
      >
        <input
          type="checkbox"
          aria-label="Preserve Luminosity"
          checked={current.preserveLuminosity}
          onChange={(e) => commit({ ...current, preserveLuminosity: e.target.checked })}
          className="cursor-pointer focus-visible:outline-none"
        />
        <span>Preserve Luminosity</span>
      </label>
    </div>
  );
}

export const ColorBalanceSplitToning = /*#__PURE__*/ memoWithDisplayName(
  ColorBalanceSplitToningInner,
  'ColorBalanceSplitToning'
);
