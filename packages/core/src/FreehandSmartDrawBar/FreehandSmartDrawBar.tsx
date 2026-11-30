'use client';

import { useCallback } from 'react';
import { Eraser, Highlighter, PenTool, Sparkles } from 'lucide-react';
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

export type FreehandDrawTool = 'pen' | 'highlighter' | 'eraser';

export interface FreehandDrawConfig {
  tool: FreehandDrawTool;
  strokeWidth: number;
  opacity: number;
  smartShape: boolean;
}

export interface FreehandSmartDrawBarProps extends BaseProps<HTMLDivElement> {
  /** Controlled drawing bar state. */
  config?: FreehandDrawConfig;
  /** Initial uncontrolled drawing bar state. */
  defaultConfig?: FreehandDrawConfig;
  /** Fired whenever tool, stroke weight, opacity, or smart-shape toggle changes. */
  onConfigChange?: (config: FreehandDrawConfig) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('freehand-smart-draw-bar');

const DEFAULT_CONFIG: FreehandDrawConfig = {
  tool: 'pen',
  strokeWidth: 3,
  opacity: 90,
  smartShape: true,
};

function FreehandSmartDrawBarInner({
  config,
  defaultConfig = DEFAULT_CONFIG,
  onConfigChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: FreehandSmartDrawBarProps) {
  const override = useComponentOverride('FreehandSmartDrawBar');
  const [active, setActive] = useControllableState<FreehandDrawConfig>({
    value: config,
    defaultValue: defaultConfig,
    onChange: onConfigChange,
  });

  const patch = useCallback(
    (next: Partial<FreehandDrawConfig>) => {
      setActive({ ...active, ...next });
    },
    [active, setActive]
  );

  const merged = mergeProps({
    themeTarget: themeProps('FreehandSmartDrawBar', {
      tool: active.tool,
      smartShape: active.smartShape,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl px-3 py-2 inline-flex flex-wrap items-center gap-3 max-w-full min-w-0 select-none`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="toolbar" aria-label="Freehand and smart draw controls" {...rest} {...merged}>
      <div className="inline-flex items-center gap-1" role="radiogroup" aria-label="Drawing tool">
        {(
          [
            { id: 'pen', label: 'Pen', icon: <PenTool aria-hidden="true" className="w-3.5 h-3.5" /> },
            { id: 'highlighter', label: 'Highlighter', icon: <Highlighter aria-hidden="true" className="w-3.5 h-3.5" /> },
            { id: 'eraser', label: 'Eraser', icon: <Eraser aria-hidden="true" className="w-3.5 h-3.5" /> },
          ] as const
        ).map((item) => {
          const selected = active.tool === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => patch({ tool: item.id })}
              className={cx(
                'prism-focus-ring h-7 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 border cursor-pointer',
                selected ? 'prism-btn-primary' : 'prism-well'
              )}
              style={selected ? undefined : { ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <label className="inline-flex items-center gap-1.5 text-[11px]" style={STYLE_TEXT_SECONDARY}>
        <span>Width</span>
        <input
          type="range"
          aria-label="Stroke width"
          min={1}
          max={16}
          value={active.strokeWidth}
          onChange={(e) => patch({ strokeWidth: Number(e.target.value) })}
          className="prism-focus-ring w-16 cursor-pointer"
        />
        <span className="font-mono w-6 text-right" style={STYLE_TEXT_PRIMARY}>
          {active.strokeWidth}px
        </span>
      </label>

      <label className="inline-flex items-center gap-1.5 text-[11px]" style={STYLE_TEXT_SECONDARY}>
        <span>Opacity</span>
        <input
          type="range"
          aria-label="Stroke opacity"
          min={10}
          max={100}
          step={5}
          value={active.opacity}
          onChange={(e) => patch({ opacity: Number(e.target.value) })}
          className="prism-focus-ring w-16 cursor-pointer"
        />
        <span className="font-mono w-8 text-right" style={STYLE_TEXT_PRIMARY}>
          {active.opacity}%
        </span>
      </label>

      <button
        type="button"
        role="switch"
        aria-checked={active.smartShape}
        onClick={() => patch({ smartShape: !active.smartShape })}
        className={cx(
          'prism-focus-ring h-7 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer',
          active.smartShape ? 'prism-btn-primary' : 'prism-well'
        )}
        style={active.smartShape ? undefined : { ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
      >
        <Sparkles aria-hidden="true" className="w-3.5 h-3.5" style={active.smartShape ? undefined : STYLE_PRIMARY_MAIN} />
        <span>Smart-Shape</span>
      </button>
    </div>
  );
}

export const FreehandSmartDrawBar = /*#__PURE__*/ memoWithDisplayName(
  FreehandSmartDrawBarInner,
  'FreehandSmartDrawBar'
);
