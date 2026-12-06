'use client';

import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { Crosshair, RotateCcw } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber, sanitizeUrl } from '../utils/sanitize';
import { STYLE_BG_PRIMARY, STYLE_BORDER_PRIMARY, STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type FocalCropPreset = '16:9' | '4:3' | '1:1' | '9:16';

export interface FocalPoint {
  x: number;
  y: number;
}

type ImageFocalBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface ImageFocalPointPickerProps extends ImageFocalBaseProps {
  /** Controlled focal point percentage `{ x: 0..100, y: 0..100 }`. */
  value?: FocalPoint;
  /** Initial focal point when uncontrolled. */
  defaultValue?: FocalPoint;
  /** Fired whenever focal point changes. */
  onChange?: (next: FocalPoint) => void;
  /** Optional image source URL for preview. */
  imageSrc?: string;
  /** Accessible alt text for the preview image. */
  imageAlt?: string;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('image-focal-point-picker');
const CROP_PRESETS: ReadonlyArray<FocalCropPreset> = /*#__PURE__*/ Object.freeze(['16:9', '4:3', '1:1', '9:16']);
const CROP_ASPECT_CLASS: Record<FocalCropPreset, string> = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square max-w-[220px] mx-auto',
  '9:16': 'aspect-[9/16] max-w-[140px] mx-auto',
};

function ImageFocalPointPickerInner({
  value: controlledValue,
  defaultValue = { x: 50, y: 50 },
  onChange,
  imageSrc,
  imageAlt = 'Focal point preview',
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ImageFocalPointPickerProps) {
  const override = useComponentOverride('ImageFocalPointPicker');
  const frameRef = useRef<HTMLDivElement>(null);
  const [internalValue, setInternalValue] = useState<FocalPoint>(defaultValue);
  const [crop, setCrop] = useState<FocalCropPreset>('16:9');

  const point = controlledValue ?? internalValue;
  const safeX = Math.round(clampNumber(point.x, 0, 100, 50));
  const safeY = Math.round(clampNumber(point.y, 0, 100, 50));

  const commit = (x: number, y: number) => {
    const next: FocalPoint = {
      x: Math.round(clampNumber(x, 0, 100, 50)),
      y: Math.round(clampNumber(y, 0, 100, 50)),
    };
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button > 0) return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;
    commit(xPct, yPct);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.nativeEvent.isComposing) return;
    const step = event.shiftKey ? 10 : 2;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      commit(safeX - step, safeY);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      commit(safeX + step, safeY);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      commit(safeX, safeY - step);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      commit(safeX, safeY + step);
    }
  };

  const merged = mergeProps({
    themeTarget: themeProps('ImageFocalPointPicker', { crop }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Image Focal Point Picker" {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Crosshair aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Image Focal Point
          </span>
          <span className="text-[11px] font-mono tabular-nums" style={STYLE_TEXT_SECONDARY}>
            ({safeX}%, {safeY}%)
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div role="group" aria-label="Aspect ratio crop" className="prism-well p-0.5 rounded-full inline-flex items-center gap-0.5">
            {CROP_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                aria-pressed={crop === preset}
                onClick={() => setCrop(preset)}
                className={cx(
                  'prism-focus-ring px-2 py-0.5 rounded-full text-[11px] font-mono cursor-pointer',
                  crop === preset ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
                )}
              >
                {preset}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Reset focal point"
            onClick={() => commit(50, 50)}
            className="prism-btn-secondary prism-focus-ring p-1.5 rounded-full cursor-pointer"
          >
            <RotateCcw aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={frameRef}
        data-testid="focal-point-frame"
        onPointerDown={handlePointerDown}
        className={cx(
          'prism-well relative w-full rounded-xl overflow-hidden cursor-crosshair select-none',
          CROP_ASPECT_CLASS[crop]
        )}
      >
        {(() => {
          const safeImageSrc = imageSrc ? sanitizeUrl(imageSrc, true) : '';
          return safeImageSrc ? (
            <img
              src={safeImageSrc}
              alt={imageAlt}
              className="w-full h-full object-cover pointer-events-none"
              style={{ objectPosition: `${safeX}% ${safeY}%` }}
            />
          ) : (
            <svg
              viewBox="0 0 320 180"
              aria-hidden="true"
              className="w-full h-full block pointer-events-none prism-contain-box"
            >
              <rect x="0" y="0" width="320" height="180" fill="var(--prism-bg-mid)" />
              <circle cx="160" cy="78" r="36" fill="var(--prism-primary-main)" fillOpacity={0.35} />
              <path d="M0 140 L90 92 L175 130 L245 84 L320 128 L320 180 L0 180 Z" fill="var(--prism-secondary-main)" fillOpacity={0.45} />
            </svg>
          );
        })()}

        <div
          role="slider"
          tabIndex={0}
          aria-label="Focal point crosshair"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={safeX}
          aria-valuetext={`${safeX}% horizontal, ${safeY}% vertical`}
          onKeyDown={handleKeyDown}
          data-testid="focal-point-dot"
          className="prism-crystal prism-focus-ring absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 flex items-center justify-center shadow-md"
          style={{
            left: `${safeX}%`,
            top: `${safeY}%`,
            ...STYLE_BORDER_PRIMARY,
          }}
        >
          <span className="w-2 h-2 rounded-full" style={STYLE_BG_PRIMARY} />
        </div>
      </div>
    </div>
  );
}

export const ImageFocalPointPicker = /*#__PURE__*/ memoWithDisplayName(
  ImageFocalPointPickerInner,
  'ImageFocalPointPicker'
);
