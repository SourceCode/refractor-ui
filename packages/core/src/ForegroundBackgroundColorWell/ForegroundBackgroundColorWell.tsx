'use client';

import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_BORDER_PRIMARY,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SwatchSlot = 'foreground' | 'background';

export type ColorWellTone =
  | 'black'
  | 'white'
  | 'primary'
  | 'secondary'
  | 'rose'
  | 'amber'
  | 'emerald'
  | 'cyan'
  | 'violet';

export interface ColorWellState {
  foreground: ColorWellTone;
  background: ColorWellTone;
  activeSlot: SwatchSlot;
}

type ForegroundBackgroundColorWellBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface ForegroundBackgroundColorWellProps extends ForegroundBackgroundColorWellBaseProps {
  /** Controlled foreground/background swatch state. */
  value?: ColorWellState;
  /** Initial uncontrolled swatch state. */
  defaultValue?: Partial<ColorWellState>;
  /** Fired when active slot, swap, or reset to black/white occurs. */
  onChange?: (next: ColorWellState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('foreground-background-color-well');

export const DEFAULT_COLOR_WELL: Readonly<ColorWellState> = Object.freeze({
  foreground: 'primary',
  background: 'white',
  activeSlot: 'foreground',
});

function getToneClass(tone: ColorWellTone): string {
  switch (tone) {
    case 'black':
      return 'bg-slate-950';
    case 'white':
      return 'bg-white';
    case 'primary':
      return 'bg-sky-500';
    case 'secondary':
      return 'bg-indigo-500';
    case 'rose':
      return 'bg-rose-500';
    case 'amber':
      return 'bg-amber-500';
    case 'emerald':
      return 'bg-emerald-500';
    case 'cyan':
      return 'bg-cyan-400';
    case 'violet':
      return 'bg-violet-500';
  }
}

function ForegroundBackgroundColorWellInner({
  value: controlledValue,
  defaultValue,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ForegroundBackgroundColorWellProps) {
  const override = useComponentOverride('ForegroundBackgroundColorWell');
  const [internalValue, setInternalValue] = useState<ColorWellState>(() => ({
    ...DEFAULT_COLOR_WELL,
    ...defaultValue,
  }));

  const current = controlledValue ?? internalValue;

  const commit = (next: ColorWellState) => {
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const handleSwap = () => {
    commit({
      ...current,
      foreground: current.background,
      background: current.foreground,
    });
  };

  const handleResetBW = () => {
    commit({
      ...current,
      foreground: 'black',
      background: 'white',
    });
  };

  const merged = mergeProps({
    themeTarget: themeProps('ForegroundBackgroundColorWell', { activeSlot: current.activeSlot }),
    baseClassName: cx(
      ROOT_CLASS,
      'prism-slab rounded-2xl p-3 inline-flex items-center gap-3 border'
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
      role="group"
      aria-label="Foreground and background color well"
      {...rest}
      {...merged}
      style={{ ...STYLE_BORDER_DIVIDER, ...merged.style }}
    >
      <div className="relative w-12 h-12 shrink-0">
        <button
          type="button"
          aria-label={`Background color: ${current.background}`}
          aria-pressed={current.activeSlot === 'background'}
          onClick={() => commit({ ...current, activeSlot: 'background' })}
          className={cx(
            'absolute bottom-0 right-0 w-8 h-8 rounded-lg border-2 shadow-sm cursor-pointer transition-transform focus-visible:outline-none focus-visible:ring-2',
            getToneClass(current.background),
            current.activeSlot === 'background' ? 'z-20 scale-105' : 'z-0'
          )}
          style={current.activeSlot === 'background' ? STYLE_BORDER_PRIMARY : STYLE_BORDER_DIVIDER}
        />

        <button
          type="button"
          aria-label={`Foreground color: ${current.foreground}`}
          aria-pressed={current.activeSlot === 'foreground'}
          onClick={() => commit({ ...current, activeSlot: 'foreground' })}
          className={cx(
            'absolute top-0 left-0 w-8 h-8 rounded-lg border-2 shadow-md cursor-pointer transition-transform focus-visible:outline-none focus-visible:ring-2',
            getToneClass(current.foreground),
            current.activeSlot === 'foreground' ? 'z-20 scale-105' : 'z-10'
          )}
          style={current.activeSlot === 'foreground' ? STYLE_BORDER_PRIMARY : STYLE_BORDER_DIVIDER}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Swap foreground and background colors"
            onClick={handleSwap}
            className="prism-chip h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_TEXT_PRIMARY}
          >
            <ArrowLeftRight className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Swap</span>
          </button>

          <button
            type="button"
            aria-label="Reset to black and white"
            onClick={handleResetBW}
            className="prism-chip h-7 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_TEXT_SECONDARY}
          >
            <span className="relative w-3.5 h-3.5 inline-block shrink-0" aria-hidden="true">
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-xs bg-white border" style={STYLE_BORDER_DIVIDER} />
              <span className="absolute top-0 left-0 w-2.5 h-2.5 rounded-xs bg-slate-950 border" style={STYLE_BORDER_DIVIDER} />
            </span>
            <span>D</span>
          </button>
        </div>

        <div className="text-[11px] font-mono leading-none" style={STYLE_TEXT_SECONDARY}>
          FG: <span style={STYLE_TEXT_PRIMARY}>{current.foreground}</span> · BG:{' '}
          <span style={STYLE_TEXT_PRIMARY}>{current.background}</span>
        </div>
      </div>
    </div>
  );
}

export const ForegroundBackgroundColorWell = /*#__PURE__*/ memoWithDisplayName(
  ForegroundBackgroundColorWellInner,
  'ForegroundBackgroundColorWell'
);
