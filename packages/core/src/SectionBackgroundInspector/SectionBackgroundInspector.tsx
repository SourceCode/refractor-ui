'use client';

import { useState } from 'react';
import { Image, Layers, Sparkles, Video } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SectionBackdropMode = 'solid' | 'gradient' | 'image' | 'video' | 'generative';

export interface SectionBackgroundConfig {
  mode: SectionBackdropMode;
  overlayOpacity: number;
  parallaxSpeed: number;
  mediaUrl: string;
}

type SectionBgBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface SectionBackgroundInspectorProps extends SectionBgBaseProps {
  /** Controlled backdrop settings. */
  value?: SectionBackgroundConfig;
  /** Initial backdrop settings when uncontrolled. */
  defaultValue?: SectionBackgroundConfig;
  /** Fired whenever backdrop mode, media URL, overlay opacity, or parallax speed changes. */
  onChange?: (next: SectionBackgroundConfig) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('section-background-inspector');
const BACKDROP_MODES: ReadonlyArray<SectionBackdropMode> = /*#__PURE__*/ Object.freeze([
  'solid',
  'gradient',
  'image',
  'video',
  'generative',
]);

const DEFAULT_CONFIG: SectionBackgroundConfig = {
  mode: 'gradient',
  overlayOpacity: 35,
  parallaxSpeed: 20,
  mediaUrl: '/media/caustic-ribbon.mp4',
};

function SectionBackgroundInspectorInner({
  value: controlledValue,
  defaultValue = DEFAULT_CONFIG,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SectionBackgroundInspectorProps) {
  const override = useComponentOverride('SectionBackgroundInspector');
  const [internalValue, setInternalValue] = useState<SectionBackgroundConfig>(defaultValue);

  const config = controlledValue ?? internalValue;

  const update = (patch: Partial<SectionBackgroundConfig>) => {
    const next: SectionBackgroundConfig = { ...config, ...patch };
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('SectionBackgroundInspector', { mode: config.mode }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Section Background Inspector" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Section Background
          </span>
        </div>
        <span className="text-[11px] font-mono capitalize" style={STYLE_TEXT_SECONDARY}>
          {config.mode} · {config.overlayOpacity}% overlay
        </span>
      </div>

      <div role="tablist" aria-label="Backdrop type" className="prism-well p-1 rounded-full flex flex-wrap gap-1">
        {BACKDROP_MODES.map((mode) => (
          <button
            key={mode}
            type="button"
            role="tab"
            aria-selected={config.mode === mode}
            onClick={() => update({ mode })}
            className={cx(
              'prism-focus-ring px-2.5 py-1 rounded-full text-xs capitalize inline-flex items-center gap-1 cursor-pointer',
              config.mode === mode ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
            )}
          >
            {mode === 'image' ? <Image aria-hidden="true" className="w-3 h-3" /> : null}
            {mode === 'video' ? <Video aria-hidden="true" className="w-3 h-3" /> : null}
            {mode === 'generative' ? <Sparkles aria-hidden="true" className="w-3 h-3" /> : null}
            <span>{mode}</span>
          </button>
        ))}
      </div>

      {config.mode === 'image' || config.mode === 'video' ? (
        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>{config.mode === 'image' ? 'Image Source URL' : 'Video Loop URL'}</span>
          <input
            type="text"
            aria-label="Backdrop media URL"
            value={config.mediaUrl}
            onChange={(e) => update({ mediaUrl: e.target.value })}
            className="prism-input prism-focus-ring px-2.5 py-1.5 rounded-lg text-xs font-mono"
            style={STYLE_TEXT_PRIMARY}
          />
        </label>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>Overlay Opacity ({config.overlayOpacity}%)</span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            aria-label="Overlay opacity"
            value={config.overlayOpacity}
            onChange={(e) => update({ overlayOpacity: Number(e.target.value) })}
            className="prism-focus-ring w-full cursor-pointer"
          />
        </label>

        <label className="flex flex-col gap-1 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          <span>Scroll Parallax Speed ({config.parallaxSpeed}%)</span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            aria-label="Scroll parallax speed"
            value={config.parallaxSpeed}
            onChange={(e) => update({ parallaxSpeed: Number(e.target.value) })}
            className="prism-focus-ring w-full cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
}

export const SectionBackgroundInspector = /*#__PURE__*/ memoWithDisplayName(
  SectionBackgroundInspectorInner,
  'SectionBackgroundInspector'
);
