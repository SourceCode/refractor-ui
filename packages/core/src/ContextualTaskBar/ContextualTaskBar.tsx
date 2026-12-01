'use client';

import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Eraser,
  Palette,
  Pin,
  PinOff,
  RotateCw,
  Scan,
  Sparkles,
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

export type ContextualTaskActionId =
  | 'select-subject'
  | 'remove-background'
  | 'adjust-colors'
  | 'rotate-flip'
  | 'generative-fill';

export interface ContextualTaskAction {
  id: ContextualTaskActionId;
  label: string;
  disabled?: boolean;
}

type ContextualTaskBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface ContextualTaskBarProps extends ContextualTaskBarBaseProps {
  /** Active canvas selection badge text. */
  selectionLabel?: string;
  /** Custom action list; defaults to standard creative next-step actions. */
  actions?: ReadonlyArray<ContextualTaskAction>;
  /** Controlled pinned state. */
  pinned?: boolean;
  /** Initial pinned state when uncontrolled. */
  defaultPinned?: boolean;
  /** Controlled collapsed state. */
  collapsed?: boolean;
  /** Initial collapsed state when uncontrolled. */
  defaultCollapsed?: boolean;
  /** Fired when a quick next-step action button is clicked. */
  onAction?: (actionId: ContextualTaskActionId) => void;
  /** Fired when pin/unpin is toggled. */
  onPinChange?: (pinned: boolean) => void;
  /** Fired when collapse/expand is toggled. */
  onCollapseChange?: (collapsed: boolean) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('contextual-task-bar');

export const DEFAULT_CONTEXTUAL_ACTIONS: ReadonlyArray<ContextualTaskAction> = [
  { id: 'select-subject', label: 'Select Subject' },
  { id: 'remove-background', label: 'Remove Background' },
  { id: 'adjust-colors', label: 'Adjust Colors' },
  { id: 'rotate-flip', label: 'Rotate/Flip' },
  { id: 'generative-fill', label: 'Generative Fill' },
];

function renderActionIcon(id: ContextualTaskActionId) {
  switch (id) {
    case 'select-subject':
      return <Scan className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'remove-background':
      return <Eraser className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'adjust-colors':
      return <Palette className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'rotate-flip':
      return <RotateCw className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
    case 'generative-fill':
      return <Sparkles className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />;
  }
}

function ContextualTaskBarInner({
  selectionLabel = 'Active Selection',
  actions = DEFAULT_CONTEXTUAL_ACTIONS,
  pinned: controlledPinned,
  defaultPinned = false,
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onAction,
  onPinChange,
  onCollapseChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ContextualTaskBarProps) {
  const override = useComponentOverride('ContextualTaskBar');
  const [internalPinned, setInternalPinned] = useState(defaultPinned);
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const [lastAction, setLastAction] = useState<ContextualTaskActionId | null>(null);

  const isPinned = controlledPinned ?? internalPinned;
  const isCollapsed = controlledCollapsed ?? internalCollapsed;

  const togglePin = () => {
    const next = !isPinned;
    if (controlledPinned === undefined) {
      setInternalPinned(next);
    }
    onPinChange?.(next);
  };

  const toggleCollapse = () => {
    const next = !isCollapsed;
    if (controlledCollapsed === undefined) {
      setInternalCollapsed(next);
    }
    onCollapseChange?.(next);
  };

  const handleAction = (id: ContextualTaskActionId) => {
    setLastAction(id);
    onAction?.(id);
  };

  const merged = mergeProps({
    themeTarget: themeProps('ContextualTaskBar', { pinned: isPinned, collapsed: isCollapsed }),
    baseClassName: cx(
      ROOT_CLASS,
      'prism-slab rounded-full px-3 py-1.5 inline-flex flex-wrap items-center gap-1.5 border shadow-lg'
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
      aria-label="Contextual task bar"
      {...rest}
      {...merged}
      style={{ ...STYLE_BORDER_DIVIDER, ...merged.style }}
    >
      <span
        className="text-xs font-semibold px-2 py-1 rounded-full shrink-0"
        style={STYLE_PRIMARY_MAIN}
      >
        {selectionLabel}
      </span>

      {!isCollapsed && (
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Quick selection actions">
          {actions.map((action) => {
            const isRecent = lastAction === action.id;
            return (
              <button
                key={action.id}
                type="button"
                disabled={action.disabled}
                onClick={() => handleAction(action.id)}
                className={cx(
                  'h-7 px-2.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 transition-colors focus-visible:outline-none focus-visible:ring-2',
                  isRecent ? 'shadow-sm' : 'prism-chip'
                )}
                style={isRecent ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
              >
                {renderActionIcon(action.id)}
                <span className="leading-none">{action.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-1 pl-1 border-l" style={STYLE_BORDER_DIVIDER}>
        <button
          type="button"
          aria-label={isPinned ? 'Unpin task bar' : 'Pin task bar'}
          aria-pressed={isPinned}
          onClick={togglePin}
          className={cx(
            'h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2',
            isPinned ? 'shadow-sm' : 'prism-chip'
          )}
          style={isPinned ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
        >
          {isPinned ? (
            <PinOff className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          ) : (
            <Pin className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          aria-label={isCollapsed ? 'Expand task bar' : 'Collapse task bar'}
          aria-expanded={!isCollapsed}
          onClick={toggleCollapse}
          className="prism-chip h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2"
          style={STYLE_TEXT_SECONDARY}
        >
          {isCollapsed ? (
            <ChevronDown className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}

export const ContextualTaskBar = /*#__PURE__*/ memoWithDisplayName(
  ContextualTaskBarInner,
  'ContextualTaskBar'
);
