'use client';

import { useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Eraser,
  Lasso,
  Move,
  Paintbrush,
  RotateCcw,
  Type,
  Wand2,
} from 'lucide-react';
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

export type ToolOptionsBarTool = 'brush' | 'eraser' | 'lasso' | 'wand' | 'text' | 'move';

export type ToolTextAlignment = 'left' | 'center' | 'right';

export interface ToolOptionsState {
  size: number;
  opacity: number;
  smoothing: number;
  hardness: number;
  tolerance: number;
  feathering: number;
  fontSize: number;
  alignment: ToolTextAlignment;
  antiAlias: boolean;
  contiguous: boolean;
  autoSelect: boolean;
}

type ToolOptionsBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface ToolOptionsBarProps extends ToolOptionsBarBaseProps {
  /** Controlled active tool identifier. */
  activeTool?: ToolOptionsBarTool;
  /** Initial active tool when uncontrolled. */
  defaultTool?: ToolOptionsBarTool;
  /** Initial or controlled tool option values. */
  options?: Partial<ToolOptionsState>;
  /** Fired when the user selects a different tool. */
  onToolChange?: (tool: ToolOptionsBarTool) => void;
  /** Fired whenever any tool option field changes. */
  onOptionsChange?: (tool: ToolOptionsBarTool, next: ToolOptionsState) => void;
  /** Fired when the active tool options are reset to defaults. */
  onResetTool?: (tool: ToolOptionsBarTool, defaults: ToolOptionsState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('tool-options-bar');

export const DEFAULT_TOOL_OPTIONS: Readonly<ToolOptionsState> = Object.freeze({
  size: 24,
  opacity: 100,
  smoothing: 20,
  hardness: 85,
  tolerance: 32,
  feathering: 4,
  fontSize: 18,
  alignment: 'left',
  antiAlias: true,
  contiguous: true,
  autoSelect: true,
});

interface ToolMeta {
  id: ToolOptionsBarTool;
  label: string;
}

const TOOLS: ReadonlyArray<ToolMeta> = [
  { id: 'brush', label: 'Brush' },
  { id: 'eraser', label: 'Eraser' },
  { id: 'lasso', label: 'Lasso' },
  { id: 'wand', label: 'Magic Wand' },
  { id: 'text', label: 'Text' },
  { id: 'move', label: 'Move' },
];

const ALIGNMENTS: ReadonlyArray<ToolTextAlignment> = ['left', 'center', 'right'];

function renderToolIcon(tool: ToolOptionsBarTool) {
  switch (tool) {
    case 'brush':
      return <Paintbrush className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'eraser':
      return <Eraser className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'lasso':
      return <Lasso className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'wand':
      return <Wand2 className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'text':
      return <Type className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'move':
      return <Move className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
  }
}

function renderAlignIcon(align: ToolTextAlignment) {
  switch (align) {
    case 'left':
      return <AlignLeft className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'center':
      return <AlignCenter className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'right':
      return <AlignRight className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
  }
}

function ToolOptionsBarInner({
  activeTool: controlledTool,
  defaultTool = 'brush',
  options: externalOptions,
  onToolChange,
  onOptionsChange,
  onResetTool,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ToolOptionsBarProps) {
  const override = useComponentOverride('ToolOptionsBar');
  const [internalTool, setInternalTool] = useState<ToolOptionsBarTool>(defaultTool);
  const [internalOptions, setInternalOptions] = useState<ToolOptionsState>(() => ({
    ...DEFAULT_TOOL_OPTIONS,
    ...externalOptions,
  }));

  const currentTool = controlledTool ?? internalTool;
  const currentOptions: ToolOptionsState = externalOptions
    ? { ...internalOptions, ...externalOptions }
    : internalOptions;

  const selectTool = (tool: ToolOptionsBarTool) => {
    if (controlledTool === undefined) {
      setInternalTool(tool);
    }
    onToolChange?.(tool);
  };

  const updateField = <K extends keyof ToolOptionsState>(key: K, value: ToolOptionsState[K]) => {
    const next: ToolOptionsState = { ...currentOptions, [key]: value };
    setInternalOptions(next);
    onOptionsChange?.(currentTool, next);
  };

  const resetCurrentTool = () => {
    const next: ToolOptionsState = { ...DEFAULT_TOOL_OPTIONS };
    setInternalOptions(next);
    onOptionsChange?.(currentTool, next);
    onResetTool?.(currentTool, next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('ToolOptionsBar', { activeTool: currentTool }),
    baseClassName: cx(
      ROOT_CLASS,
      'prism-slab rounded-2xl px-3 py-2 flex flex-wrap items-center gap-2 border'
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
      role="toolbar"
      aria-label="Tool options bar"
      {...rest}
      {...merged}
      style={{ ...STYLE_BORDER_DIVIDER, ...merged.style }}
    >
      <div className="flex items-center gap-1 pr-2 border-r" style={STYLE_BORDER_DIVIDER} role="group" aria-label="Active tool selector">
        {TOOLS.map((tool) => {
          const isActive = currentTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              aria-label={tool.label}
              aria-pressed={isActive}
              onClick={() => selectTool(tool.id)}
              className={cx(
                'h-8 px-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2',
                isActive ? 'shadow-sm' : 'prism-chip'
              )}
              style={isActive ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
            >
              {renderToolIcon(tool.id)}
              <span className="hidden sm:inline leading-none">{tool.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
        {(currentTool === 'brush' || currentTool === 'eraser') && (
          <>
            <label className="flex items-center gap-2 text-xs">
              <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
                Size
              </span>
              <input
                type="range"
                aria-label="Brush size"
                min={1}
                max={200}
                value={currentOptions.size}
                onChange={(e) => updateField('size', Number(e.target.value))}
                className="w-24 accent-current cursor-pointer focus-visible:outline-none"
                style={STYLE_PRIMARY_MAIN}
              />
              <span className="font-mono text-xs w-10 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
                {currentOptions.size}px
              </span>
            </label>

            <label className="flex items-center gap-2 text-xs">
              <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
                Opacity
              </span>
              <input
                type="range"
                aria-label="Tool opacity"
                min={0}
                max={100}
                value={currentOptions.opacity}
                onChange={(e) => updateField('opacity', Number(e.target.value))}
                className="w-24 accent-current cursor-pointer focus-visible:outline-none"
                style={STYLE_PRIMARY_MAIN}
              />
              <span className="font-mono text-xs w-9 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
                {currentOptions.opacity}%
              </span>
            </label>
          </>
        )}

        {currentTool === 'brush' && (
          <label className="flex items-center gap-2 text-xs">
            <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
              Smoothing
            </span>
            <input
              type="range"
              aria-label="Brush smoothing"
              min={0}
              max={100}
              value={currentOptions.smoothing}
              onChange={(e) => updateField('smoothing', Number(e.target.value))}
              className="w-24 accent-current cursor-pointer focus-visible:outline-none"
              style={STYLE_PRIMARY_MAIN}
            />
            <span className="font-mono text-xs w-9 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
              {currentOptions.smoothing}%
            </span>
          </label>
        )}

        {currentTool === 'eraser' && (
          <label className="flex items-center gap-2 text-xs">
            <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
              Hardness
            </span>
            <input
              type="range"
              aria-label="Eraser hardness"
              min={0}
              max={100}
              value={currentOptions.hardness}
              onChange={(e) => updateField('hardness', Number(e.target.value))}
              className="w-24 accent-current cursor-pointer focus-visible:outline-none"
              style={STYLE_PRIMARY_MAIN}
            />
            <span className="font-mono text-xs w-9 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
              {currentOptions.hardness}%
            </span>
          </label>
        )}

        {currentTool === 'wand' && (
          <label className="flex items-center gap-2 text-xs">
            <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
              Tolerance
            </span>
            <input
              type="range"
              aria-label="Wand tolerance"
              min={0}
              max={255}
              value={currentOptions.tolerance}
              onChange={(e) => updateField('tolerance', Number(e.target.value))}
              className="w-24 accent-current cursor-pointer focus-visible:outline-none"
              style={STYLE_PRIMARY_MAIN}
            />
            <span className="font-mono text-xs w-8 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
              {currentOptions.tolerance}
            </span>
          </label>
        )}

        {(currentTool === 'lasso' || currentTool === 'wand') && (
          <label className="flex items-center gap-2 text-xs">
            <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
              Feathering
            </span>
            <input
              type="range"
              aria-label="Selection feathering"
              min={0}
              max={100}
              value={currentOptions.feathering}
              onChange={(e) => updateField('feathering', Number(e.target.value))}
              className="w-24 accent-current cursor-pointer focus-visible:outline-none"
              style={STYLE_PRIMARY_MAIN}
            />
            <span className="font-mono text-xs w-10 text-right shrink-0" style={STYLE_TEXT_PRIMARY}>
              {currentOptions.feathering}px
            </span>
          </label>
        )}

        {currentTool === 'lasso' && (
          <label className="flex items-center gap-1.5 text-xs cursor-pointer" style={STYLE_TEXT_PRIMARY}>
            <input
              type="checkbox"
              aria-label="Anti-alias"
              checked={currentOptions.antiAlias}
              onChange={(e) => updateField('antiAlias', e.target.checked)}
              className="cursor-pointer focus-visible:outline-none"
            />
            <span>Anti-alias</span>
          </label>
        )}

        {currentTool === 'wand' && (
          <label className="flex items-center gap-1.5 text-xs cursor-pointer" style={STYLE_TEXT_PRIMARY}>
            <input
              type="checkbox"
              aria-label="Contiguous"
              checked={currentOptions.contiguous}
              onChange={(e) => updateField('contiguous', e.target.checked)}
              className="cursor-pointer focus-visible:outline-none"
            />
            <span>Contiguous</span>
          </label>
        )}

        {currentTool === 'text' && (
          <label className="flex items-center gap-2 text-xs">
            <span className="font-medium shrink-0" style={STYLE_TEXT_SECONDARY}>
              Font Size
            </span>
            <input
              type="number"
              aria-label="Text font size"
              min={8}
              max={144}
              value={currentOptions.fontSize}
              onChange={(e) => updateField('fontSize', Number(e.target.value))}
              className="prism-chip w-16 h-7 px-2 rounded-lg text-xs font-mono border focus-visible:outline-none"
              style={STYLE_BORDER_DIVIDER}
            />
            <span className="text-xs" style={STYLE_TEXT_SECONDARY}>
              pt
            </span>
          </label>
        )}

        {(currentTool === 'text' || currentTool === 'move') && (
          <div className="flex items-center gap-1" role="group" aria-label="Alignment controls">
            <span className="text-xs font-medium mr-1" style={STYLE_TEXT_SECONDARY}>
              Align
            </span>
            {ALIGNMENTS.map((align) => {
              const active = currentOptions.alignment === align;
              return (
                <button
                  key={align}
                  type="button"
                  aria-label={`Align ${align}`}
                  aria-pressed={active}
                  onClick={() => updateField('alignment', align)}
                  className={cx(
                    'h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2',
                    active ? 'shadow-sm' : 'prism-chip'
                  )}
                  style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
                >
                  {renderAlignIcon(align)}
                </button>
              );
            })}
          </div>
        )}

        {currentTool === 'move' && (
          <label className="flex items-center gap-1.5 text-xs cursor-pointer" style={STYLE_TEXT_PRIMARY}>
            <input
              type="checkbox"
              aria-label="Auto-select layer"
              checked={currentOptions.autoSelect}
              onChange={(e) => updateField('autoSelect', e.target.checked)}
              className="cursor-pointer focus-visible:outline-none"
            />
            <span>Auto-Select</span>
          </label>
        )}
      </div>

      <button
        type="button"
        onClick={resetCurrentTool}
        className="prism-chip h-8 px-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2"
        style={STYLE_TEXT_SECONDARY}
      >
        <RotateCcw className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
        <span>Reset</span>
      </button>
    </div>
  );
}

export const ToolOptionsBar = /*#__PURE__*/ memoWithDisplayName(
  ToolOptionsBarInner,
  'ToolOptionsBar'
);
