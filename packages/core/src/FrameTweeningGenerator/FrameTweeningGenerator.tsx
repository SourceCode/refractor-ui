'use client';

import { useState } from 'react';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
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

export type TweenEasing = 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';

export interface TweenParameters {
  position: boolean;
  opacity: boolean;
  layerEffects: boolean;
}

export interface TweenRequest {
  fromFrame: number;
  toFrame: number;
  framesToAdd: number;
  parameters: TweenParameters;
  easing: TweenEasing;
}

type FrameTweeningGeneratorBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSubmit'>;

export interface FrameTweeningGeneratorProps extends FrameTweeningGeneratorBaseProps {
  /** Total available frames in the timeline. */
  totalFrames?: number;
  /** Initial starting frame (1-based). */
  defaultFromFrame?: number;
  /** Initial ending frame (1-based). */
  defaultToFrame?: number;
  /** Initial number of intermediate frames to insert (1-20). */
  defaultFramesToAdd?: number;
  /** Initial easing curve. */
  defaultEasing?: TweenEasing;
  /** Initial interpolated parameters. */
  defaultParameters?: TweenParameters;
  /** Fired when the user clicks Generate with valid tween settings. */
  onGenerate?: (request: TweenRequest) => void;
  /** Optional cancel callback for dialog dismissal. */
  onCancel?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('frame-tweening-generator');

const EASING_OPTIONS: ReadonlyArray<{ value: TweenEasing; label: string; path: string }> = [
  { value: 'linear', label: 'Linear', path: 'M 4 28 L 76 4' },
  { value: 'ease-in', label: 'Ease In', path: 'M 4 28 C 44 28, 64 18, 76 4' },
  { value: 'ease-out', label: 'Ease Out', path: 'M 4 28 C 16 14, 36 4, 76 4' },
  { value: 'ease-in-out', label: 'Ease In-Out', path: 'M 4 28 C 36 28, 44 4, 76 4' },
];

const DEFAULT_PARAMETERS: TweenParameters = {
  position: true,
  opacity: true,
  layerEffects: false,
};

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function FrameTweeningGeneratorInner({
  totalFrames = 8,
  defaultFromFrame = 1,
  defaultToFrame = 2,
  defaultFramesToAdd = 5,
  defaultEasing = 'ease-in-out',
  defaultParameters = DEFAULT_PARAMETERS,
  onGenerate,
  onCancel,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: FrameTweeningGeneratorProps) {
  const override = useComponentOverride('FrameTweeningGenerator');
  const safeTotal = Math.max(2, totalFrames);
  const [fromFrame, setFromFrame] = useState<number>(() => clamp(defaultFromFrame, 1, safeTotal));
  const [toFrame, setToFrame] = useState<number>(() => clamp(defaultToFrame, 1, safeTotal));
  const [framesToAdd, setFramesToAdd] = useState<number>(() => clamp(defaultFramesToAdd, 1, 20));
  const [easing, setEasing] = useState<TweenEasing>(defaultEasing);
  const [parameters, setParameters] = useState<TweenParameters>(defaultParameters);

  const frameOptions = Array.from({ length: safeTotal }, (_, i) => i + 1);
  const hasAnyParam = parameters.position || parameters.opacity || parameters.layerEffects;
  const canGenerate = hasAnyParam && fromFrame !== toFrame;

  const activeEasingMeta =
    EASING_OPTIONS.find((opt) => opt.value === easing) ?? EASING_OPTIONS[0];

  const toggleParam = (key: keyof TweenParameters) => {
    setParameters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleGenerate = () => {
    if (!canGenerate) return;
    onGenerate?.({
      fromFrame,
      toFrame,
      framesToAdd,
      parameters,
      easing,
    });
  };

  const merged = mergeProps({
    themeTarget: themeProps('FrameTweeningGenerator', {
      framesToAdd,
      easing,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 flex flex-col gap-3.5'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Frame Tweening Generator" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles
            className="w-4 h-4 block shrink-0 prism-contain-box"
            style={STYLE_PRIMARY_MAIN}
            aria-hidden="true"
          />
          <span
            className="text-xs font-semibold uppercase tracking-wider leading-none"
            style={STYLE_TEXT_SECONDARY}
          >
            Tween Frames
          </span>
        </div>
        <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
          Result: {safeTotal + framesToAdd} frames
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label
          className="prism-chip h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs"
          style={STYLE_BORDER_DIVIDER}
        >
          <span style={STYLE_TEXT_SECONDARY}>From</span>
          <span className="relative inline-flex items-center">
            <select
              aria-label="From frame"
              value={fromFrame}
              onChange={(e) => setFromFrame(Number(e.target.value))}
              className="appearance-none bg-transparent font-mono font-semibold pr-4 focus-visible:outline-none cursor-pointer"
              style={STYLE_TEXT_PRIMARY}
            >
              {frameOptions.map((n) => (
                <option key={n} value={n}>
                  Frame {n}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-3 h-3 pointer-events-none shrink-0 absolute right-0 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
              style={STYLE_TEXT_SECONDARY}
              aria-hidden="true"
            />
          </span>
        </label>

        <ArrowRight
          className="w-3.5 h-3.5 block shrink-0 prism-contain-box"
          style={STYLE_PRIMARY_MAIN}
          aria-hidden="true"
        />

        <label
          className="prism-chip h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs"
          style={STYLE_BORDER_DIVIDER}
        >
          <span style={STYLE_TEXT_SECONDARY}>To</span>
          <span className="relative inline-flex items-center">
            <select
              aria-label="To frame"
              value={toFrame}
              onChange={(e) => setToFrame(Number(e.target.value))}
              className="appearance-none bg-transparent font-mono font-semibold pr-4 focus-visible:outline-none cursor-pointer"
              style={STYLE_TEXT_PRIMARY}
            >
              {frameOptions.map((n) => (
                <option key={n} value={n}>
                  Frame {n}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-3 h-3 pointer-events-none shrink-0 absolute right-0 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
              style={STYLE_TEXT_SECONDARY}
              aria-hidden="true"
            />
          </span>
        </label>
      </div>

      <label className="flex items-center justify-between gap-3 text-xs">
        <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
          Frames to Insert
        </span>
        <input
          type="range"
          aria-label="Frames to insert"
          min={1}
          max={20}
          value={framesToAdd}
          onChange={(e) => setFramesToAdd(clamp(Number(e.target.value), 1, 20))}
          className="flex-1 min-w-0 cursor-pointer"
        />
        <input
          type="number"
          aria-label="Frames to insert count"
          min={1}
          max={20}
          value={framesToAdd}
          onChange={(e) => {
            const parsed = Number(e.target.value);
            if (!Number.isNaN(parsed)) {
              setFramesToAdd(clamp(Math.round(parsed), 1, 20));
            }
          }}
          className="prism-chip w-14 h-7 px-2 rounded-lg border font-mono text-xs text-right focus-visible:outline-none"
          style={STYLE_BORDER_DIVIDER}
        />
      </label>

      <fieldset className="flex flex-col gap-1.5 border-t pt-2.5" style={STYLE_BORDER_DIVIDER}>
        <legend className="text-xs font-medium mb-1" style={STYLE_TEXT_SECONDARY}>
          Interpolate Parameters
        </legend>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-xs cursor-pointer" style={STYLE_TEXT_PRIMARY}>
            <input
              type="checkbox"
              checked={parameters.position}
              onChange={() => toggleParam('position')}
              className="cursor-pointer"
            />
            <span>Position</span>
          </label>

          <label className="flex items-center gap-1.5 text-xs cursor-pointer" style={STYLE_TEXT_PRIMARY}>
            <input
              type="checkbox"
              checked={parameters.opacity}
              onChange={() => toggleParam('opacity')}
              className="cursor-pointer"
            />
            <span>Opacity</span>
          </label>

          <label className="flex items-center gap-1.5 text-xs cursor-pointer" style={STYLE_TEXT_PRIMARY}>
            <input
              type="checkbox"
              checked={parameters.layerEffects}
              onChange={() => toggleParam('layerEffects')}
              className="cursor-pointer"
            />
            <span>Layer Effects</span>
          </label>
        </div>
      </fieldset>

      <div className="flex items-center justify-between gap-3 border-t pt-2.5" style={STYLE_BORDER_DIVIDER}>
        <label className="flex items-center gap-2 text-xs">
          <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
            Easing
          </span>
          <span
            className="prism-chip h-7 px-2 rounded-lg border relative inline-flex items-center"
            style={STYLE_BORDER_DIVIDER}
          >
            <select
              aria-label="Tween easing"
              value={easing}
              onChange={(e) => setEasing(e.target.value as TweenEasing)}
              className="appearance-none bg-transparent font-medium text-xs pr-4 focus-visible:outline-none cursor-pointer"
              style={STYLE_TEXT_PRIMARY}
            >
              {EASING_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-3 h-3 pointer-events-none shrink-0 absolute right-1.5 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
              style={STYLE_TEXT_SECONDARY}
              aria-hidden="true"
            />
          </span>
        </label>

        <svg
          viewBox="0 0 80 32"
          className="w-20 h-8 block shrink-0 prism-contain-box"
          aria-hidden="true"
        >
          <rect
            x="1"
            y="1"
            width="78"
            height="30"
            rx="4"
            fill="none"
            stroke="var(--prism-divider)"
            strokeWidth="1"
          />
          <path
            d={activeEasingMeta?.path ?? 'M 4 28 L 76 4'}
            fill="none"
            stroke="var(--prism-primary-main)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="prism-chip h-8 px-3 rounded-xl text-xs font-medium cursor-pointer"
            style={STYLE_TEXT_SECONDARY}
          >
            Cancel
          </button>
        )}
        <button
          type="button"
          disabled={!canGenerate}
          onClick={handleGenerate}
          className="h-8 px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
          style={STYLE_BADGE_PRIMARY}
        >
          <Sparkles className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          <span>Generate {framesToAdd} Frames</span>
        </button>
      </div>
    </div>
  );
}

export const FrameTweeningGenerator = /*#__PURE__*/ memoWithDisplayName(
  FrameTweeningGeneratorInner,
  'FrameTweeningGenerator'
);
