'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Eye, EyeOff, Layers } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BORDER_DIVIDER,
  STYLE_INFO_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface OnionSkinningConfig {
  enabled: boolean;
  prevRange: number;
  nextRange: number;
  falloffOpacity: number;
}

type OnionSkinningGhostControlBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface OnionSkinningGhostControlProps extends OnionSkinningGhostControlBaseProps {
  /** Controlled onion skinning configuration. */
  value?: OnionSkinningConfig;
  /** Initial configuration for uncontrolled mode. */
  defaultValue?: OnionSkinningConfig;
  /** Currently active frame index (1-based) shown in preview metadata. */
  activeFrameIndex?: number;
  /** Total frame count shown in preview metadata. */
  totalFrames?: number;
  /** Whether the configuration popover/panel starts open. */
  defaultOpen?: boolean;
  /** Fired whenever toggle or slider settings change. */
  onChange?: (config: OnionSkinningConfig) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('onion-skinning-ghost-control');

const DEFAULT_CONFIG: OnionSkinningConfig = {
  enabled: true,
  prevRange: 2,
  nextRange: 2,
  falloffOpacity: 55,
};

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function OnionSkinningGhostControlInner({
  value: controlledValue,
  defaultValue = DEFAULT_CONFIG,
  activeFrameIndex = 4,
  totalFrames = 12,
  defaultOpen = true,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: OnionSkinningGhostControlProps) {
  const override = useComponentOverride('OnionSkinningGhostControl');
  const [internalConfig, setInternalConfig] = useState<OnionSkinningConfig>(defaultValue);
  const config = controlledValue ?? internalConfig;
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  const updateConfig = (patch: Partial<OnionSkinningConfig>) => {
    const next: OnionSkinningConfig = {
      enabled: patch.enabled ?? config.enabled,
      prevRange: clamp(patch.prevRange ?? config.prevRange, 0, 5),
      nextRange: clamp(patch.nextRange ?? config.nextRange, 0, 5),
      falloffOpacity: clamp(patch.falloffOpacity ?? config.falloffOpacity, 10, 90),
    };
    if (controlledValue === undefined) {
      setInternalConfig(next);
    }
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('OnionSkinningGhostControl', {
      enabled: config.enabled,
      open: isOpen,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  const prevOffsets = Array.from({ length: config.prevRange }, (_, i) => i + 1);
  const nextOffsets = Array.from({ length: config.nextRange }, (_, i) => i + 1);
  const baseOpacity = config.falloffOpacity / 100;

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers
            className="w-4 h-4 block shrink-0 prism-contain-box"
            style={STYLE_PRIMARY_MAIN}
            aria-hidden="true"
          />
          <span
            className="text-xs font-semibold uppercase tracking-wider leading-none"
            style={STYLE_TEXT_SECONDARY}
          >
            Onion Skinning
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Toggle onion skinning"
            aria-pressed={config.enabled}
            onClick={() => updateConfig({ enabled: !config.enabled })}
            className="prism-chip h-7 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer"
            style={config.enabled ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
          >
            {config.enabled ? (
              <Eye className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            ) : (
              <EyeOff className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            )}
            <span>{config.enabled ? 'On' : 'Off'}</span>
          </button>

          <button
            type="button"
            aria-label={isOpen ? 'Collapse onion skin settings' : 'Expand onion skin settings'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="prism-chip h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer"
            style={STYLE_TEXT_SECONDARY}
          >
            {isOpen ? (
              <ChevronUp
                className="w-3.5 h-3.5 block shrink-0 prism-contain-box"
                aria-hidden="true"
              />
            ) : (
              <ChevronDown
                className="w-3.5 h-3.5 block shrink-0 prism-contain-box"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>

      <div className="rounded-xl border p-2 relative" style={STYLE_BORDER_DIVIDER}>
        <svg
          viewBox="0 0 240 96"
          className="w-full h-24 block prism-contain-box"
          role="img"
          aria-label={`Onion skin preview at frame ${activeFrameIndex} of ${totalFrames}`}
        >
          <line
            x1="12"
            y1="78"
            x2="228"
            y2="78"
            stroke="var(--prism-divider)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {config.enabled &&
            prevOffsets.map((step) => {
              const opacity = Math.max(0.08, baseOpacity * (1 - (step - 1) * 0.18));
              const cxPos = 120 - step * 18;
              const cyPos = 48 + step * 3;
              const strokeColor =
                step % 2 === 1 ? 'var(--prism-warning-main)' : 'var(--prism-error-main)';
              return (
                <circle
                  key={`prev-${step}`}
                  data-ghost="prev"
                  cx={cxPos}
                  cy={cyPos}
                  r="16"
                  fill={strokeColor}
                  fillOpacity={opacity * 0.45}
                  stroke={strokeColor}
                  strokeOpacity={opacity}
                  strokeWidth="1.5"
                />
              );
            })}

          {config.enabled &&
            nextOffsets.map((step) => {
              const opacity = Math.max(0.08, baseOpacity * (1 - (step - 1) * 0.18));
              const cxPos = 120 + step * 18;
              const cyPos = 48 - step * 2;
              const strokeColor =
                step % 2 === 1 ? 'var(--prism-info-main)' : 'var(--prism-secondary-main)';
              return (
                <circle
                  key={`next-${step}`}
                  data-ghost="next"
                  cx={cxPos}
                  cy={cyPos}
                  r="16"
                  fill={strokeColor}
                  fillOpacity={opacity * 0.45}
                  stroke={strokeColor}
                  strokeOpacity={opacity}
                  strokeWidth="1.5"
                />
              );
            })}

          <circle
            cx="120"
            cy="46"
            r="17"
            fill="var(--prism-primary-main)"
            fillOpacity="0.28"
            stroke="var(--prism-primary-main)"
            strokeWidth="2"
          />
        </svg>

        <div className="flex items-center justify-between text-xs mt-1 px-1">
          <span style={STYLE_WARNING_MAIN}>Prev (-{config.prevRange})</span>
          <span className="font-mono" style={STYLE_TEXT_PRIMARY}>
            Frame {activeFrameIndex} / {totalFrames}
          </span>
          <span style={STYLE_INFO_MAIN}>Next (+{config.nextRange})</span>
        </div>
      </div>

      {isOpen && (
        <div className="flex flex-col gap-2.5 pt-1 border-t" style={STYLE_BORDER_DIVIDER}>
          <label className="flex items-center justify-between gap-3 text-xs">
            <span className="w-28 shrink-0 font-medium" style={STYLE_WARNING_MAIN}>
              Previous Frames
            </span>
            <input
              type="range"
              aria-label="Previous frame range"
              min={0}
              max={5}
              step={1}
              value={config.prevRange}
              disabled={!config.enabled}
              onChange={(e) => updateConfig({ prevRange: Number(e.target.value) })}
              className="flex-1 min-w-0 cursor-pointer disabled:cursor-not-allowed"
            />
            <span className="w-8 text-right font-mono" style={STYLE_TEXT_PRIMARY}>
              {config.prevRange}
            </span>
          </label>

          <label className="flex items-center justify-between gap-3 text-xs">
            <span className="w-28 shrink-0 font-medium" style={STYLE_INFO_MAIN}>
              Next Frames
            </span>
            <input
              type="range"
              aria-label="Next frame range"
              min={0}
              max={5}
              step={1}
              value={config.nextRange}
              disabled={!config.enabled}
              onChange={(e) => updateConfig({ nextRange: Number(e.target.value) })}
              className="flex-1 min-w-0 cursor-pointer disabled:cursor-not-allowed"
            />
            <span className="w-8 text-right font-mono" style={STYLE_TEXT_PRIMARY}>
              {config.nextRange}
            </span>
          </label>

          <label className="flex items-center justify-between gap-3 text-xs">
            <span className="w-28 shrink-0 font-medium" style={STYLE_TEXT_SECONDARY}>
              Falloff Opacity
            </span>
            <input
              type="range"
              aria-label="Falloff opacity"
              min={10}
              max={90}
              step={5}
              value={config.falloffOpacity}
              disabled={!config.enabled}
              onChange={(e) => updateConfig({ falloffOpacity: Number(e.target.value) })}
              className="flex-1 min-w-0 cursor-pointer disabled:cursor-not-allowed"
            />
            <span className="w-8 text-right font-mono" style={STYLE_TEXT_PRIMARY}>
              {config.falloffOpacity}%
            </span>
          </label>
        </div>
      )}
    </div>
  );
}

export const OnionSkinningGhostControl = /*#__PURE__*/ memoWithDisplayName(
  OnionSkinningGhostControlInner,
  'OnionSkinningGhostControl'
);
