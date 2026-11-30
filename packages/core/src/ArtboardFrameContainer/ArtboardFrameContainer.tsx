'use client';

import type { ReactNode } from 'react';
import { Download, Frame, Play } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type ArtboardAspectPreset = '16:9' | '4:3' | 'A4' | 'Mobile';

export interface ArtboardFrameContainerProps extends BaseProps<HTMLDivElement> {
  /** Frame title displayed in the top-left boundary label. */
  title?: string;
  /** Controlled aspect ratio preset (`16:9`, `4:3`, `A4`, `Mobile`). */
  aspectPreset?: ArtboardAspectPreset;
  /** Initial uncontrolled aspect preset (defaults to `'16:9'`). */
  defaultAspectPreset?: ArtboardAspectPreset;
  /** Fired when user switches the aspect ratio preset. */
  onAspectPresetChange?: (preset: ArtboardAspectPreset) => void;
  /** Fired when Present / Slide action is clicked. */
  onPresentSlide?: () => void;
  /** Fired when Export Frame action is clicked. */
  onExportFrame?: (preset: ArtboardAspectPreset) => void;
  /** Spatial content rendered inside the frame boundary. */
  children?: ReactNode;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('artboard-frame-container');

const ASPECT_PRESETS: ReadonlyArray<{ id: ArtboardAspectPreset; ratioClass: string; dims: string }> = [
  { id: '16:9', ratioClass: 'aspect-video', dims: '1920 × 1080' },
  { id: '4:3', ratioClass: 'aspect-[4/3]', dims: '1440 × 1080' },
  { id: 'A4', ratioClass: 'aspect-[210/297] max-h-72', dims: '210 × 297 mm' },
  { id: 'Mobile', ratioClass: 'aspect-[9/16] max-h-72', dims: '390 × 844' },
];

function getPresetMeta(preset: ArtboardAspectPreset) {
  return ASPECT_PRESETS.find((p) => p.id === preset) ?? ASPECT_PRESETS[0]!;
}

function ArtboardFrameContainerInner({
  title = 'Frame 01 — Product Strategy',
  aspectPreset,
  defaultAspectPreset = '16:9',
  onAspectPresetChange,
  onPresentSlide,
  onExportFrame,
  children,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ArtboardFrameContainerProps) {
  const override = useComponentOverride('ArtboardFrameContainer');
  const [activePreset, setActivePreset] = useControllableState<ArtboardAspectPreset>({
    value: aspectPreset,
    defaultValue: defaultAspectPreset,
    onChange: onAspectPresetChange,
  });

  const meta = getPresetMeta(activePreset);

  const merged = mergeProps({
    themeTarget: themeProps('ArtboardFrameContainer', {
      aspect: activePreset,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3 flex flex-col gap-2.5 w-full max-w-xl min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label={title} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
        <div className="inline-flex items-center gap-1.5 min-w-0">
          <Frame aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_PRIMARY_MAIN} />
          <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
            {title}
          </span>
          <span className="font-mono text-[10px] shrink-0" style={STYLE_TEXT_SECONDARY}>
            ({meta.dims})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex items-center gap-1" role="radiogroup" aria-label="Frame aspect ratio preset">
            {ASPECT_PRESETS.map((preset) => {
              const selected = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setActivePreset(preset.id)}
                  className={cx(
                    'prism-focus-ring h-6 px-2 rounded-md text-[10px] font-mono font-semibold border cursor-pointer',
                    selected ? 'prism-btn-primary' : 'prism-well'
                  )}
                  style={selected ? undefined : STYLE_BORDER_DIVIDER}
                >
                  {preset.id}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Present frame as slide"
            onClick={() => onPresentSlide?.()}
            className="prism-focus-ring prism-well h-6 px-2 rounded-md text-[10px] font-semibold inline-flex items-center gap-1 border cursor-pointer"
            style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
          >
            <Play aria-hidden="true" className="w-3 h-3" style={STYLE_PRIMARY_MAIN} />
            Slide
          </button>

          <button
            type="button"
            aria-label="Export frame"
            onClick={() => onExportFrame?.(activePreset)}
            className="prism-focus-ring prism-well h-6 px-2 rounded-md text-[10px] font-semibold inline-flex items-center gap-1 border cursor-pointer"
            style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
          >
            <Download aria-hidden="true" className="w-3 h-3" style={STYLE_PRIMARY_MAIN} />
            Export
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center w-full">
        <div
          data-testid="artboard-canvas-boundary"
          className={cx(
            'prism-well w-full rounded-xl border-2 border-dashed p-4 flex items-center justify-center text-xs',
            meta.ratioClass
          )}
          style={{
            borderColor: 'color-mix(in srgb, var(--prism-primary-main) 45%, var(--prism-divider))',
            ...STYLE_TEXT_SECONDARY,
          }}
        >
          {children ?? `Artboard boundary (${activePreset} · ${meta.dims})`}
        </div>
      </div>
    </div>
  );
}

export const ArtboardFrameContainer = /*#__PURE__*/ memoWithDisplayName(
  ArtboardFrameContainerInner,
  'ArtboardFrameContainer'
);
