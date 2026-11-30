'use client';

import type { ReactNode } from 'react';
import {
  Frame,
  LayoutTemplate,
  MessageSquare,
  MousePointer2,
  PenTool,
  Shapes,
  Spline,
  StickyNote,
  Type,
} from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_BORDER_DIVIDER, STYLE_TEXT_PRIMARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type CreationToolId =
  | 'select'
  | 'sticky-note'
  | 'shape'
  | 'connector'
  | 'pen'
  | 'text'
  | 'frame'
  | 'comment'
  | 'templates';

export interface FloatingCreationDockProps extends BaseProps<HTMLDivElement> {
  /** Controlled active spatial creation tool. */
  activeTool?: CreationToolId;
  /** Initial uncontrolled active tool (defaults to `'select'`). */
  defaultActiveTool?: CreationToolId;
  /** Fired when user selects a tool from the dock. */
  onToolSelect?: (tool: CreationToolId) => void;
  /** Orientation of the glass rail (`'vertical'` or `'horizontal'`, defaults to `'vertical'`). */
  orientation?: 'vertical' | 'horizontal';
}

interface ToolDef {
  id: CreationToolId;
  label: string;
  shortcut: string;
  icon: ReactNode;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('floating-creation-dock');

const TOOLS: ReadonlyArray<ToolDef> = [
  { id: 'select', label: 'Select', shortcut: 'V', icon: <MousePointer2 aria-hidden="true" className="w-4 h-4" /> },
  { id: 'sticky-note', label: 'Sticky Note', shortcut: 'N', icon: <StickyNote aria-hidden="true" className="w-4 h-4" /> },
  { id: 'shape', label: 'Shape', shortcut: 'S', icon: <Shapes aria-hidden="true" className="w-4 h-4" /> },
  { id: 'connector', label: 'Connector', shortcut: 'L', icon: <Spline aria-hidden="true" className="w-4 h-4" /> },
  { id: 'pen', label: 'Pen', shortcut: 'P', icon: <PenTool aria-hidden="true" className="w-4 h-4" /> },
  { id: 'text', label: 'Text', shortcut: 'T', icon: <Type aria-hidden="true" className="w-4 h-4" /> },
  { id: 'frame', label: 'Frame', shortcut: 'F', icon: <Frame aria-hidden="true" className="w-4 h-4" /> },
  { id: 'comment', label: 'Comment', shortcut: 'C', icon: <MessageSquare aria-hidden="true" className="w-4 h-4" /> },
  { id: 'templates', label: 'Templates', shortcut: 'K', icon: <LayoutTemplate aria-hidden="true" className="w-4 h-4" /> },
];

function FloatingCreationDockInner({
  activeTool,
  defaultActiveTool = 'select',
  onToolSelect,
  orientation = 'vertical',
  className,
  style,
  xstyle,
  ref,
  ...rest
}: FloatingCreationDockProps) {
  const override = useComponentOverride('FloatingCreationDock');
  const [selectedTool, setSelectedTool] = useControllableState<CreationToolId>({
    value: activeTool,
    defaultValue: defaultActiveTool,
    onChange: onToolSelect,
  });

  const merged = mergeProps({
    themeTarget: themeProps('FloatingCreationDock', {
      tool: selectedTool,
      orientation,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-1.5 inline-flex ${
      orientation === 'horizontal' ? 'flex-row flex-wrap' : 'flex-col'
    } items-center gap-1 select-none`,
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
      aria-label="Spatial creation tools"
      aria-orientation={orientation}
      {...rest}
      {...merged}
    >
      {TOOLS.map((tool) => {
        const isActive = selectedTool === tool.id;
        return (
          <button
            key={tool.id}
            type="button"
            aria-label={`${tool.label} (${tool.shortcut})`}
            aria-pressed={isActive}
            title={`${tool.label} (${tool.shortcut})`}
            onClick={() => setSelectedTool(tool.id)}
            className={cx(
              'prism-focus-ring relative h-9 w-9 rounded-xl inline-flex items-center justify-center cursor-pointer border transition-colors',
              isActive ? 'prism-btn-primary' : 'prism-well'
            )}
            style={isActive ? undefined : { ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
          >
            {tool.icon}
          </button>
        );
      })}
    </div>
  );
}

export const FloatingCreationDock = /*#__PURE__*/ memoWithDisplayName(
  FloatingCreationDockInner,
  'FloatingCreationDock'
);
