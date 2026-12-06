'use client';

import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronRight, GripVertical } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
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

type CollapsibleWidgetGroupBaseProps = Omit<BaseProps<HTMLDivElement>, 'onToggle'>;

export interface CollapsibleWidgetGroupProps extends CollapsibleWidgetGroupBaseProps {
  /** Group section title. */
  title?: string;
  /** Optional subtitle or widget count label. */
  subtitle?: string;
  /** Initial expanded state. */
  defaultExpanded?: boolean;
  /** Optional callback fired when collapse/expand toggles. */
  onToggle?: (expanded: boolean) => void;
  /** Bundled dashboard charts/widgets rendered when expanded. */
  children?: ReactNode;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('collapsible-widget-group');

function CollapsibleWidgetGroupInner({
  title = 'Checkout Service Golden Signals',
  subtitle = '3 widgets',
  defaultExpanded = true,
  onToggle,
  children,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: CollapsibleWidgetGroupProps) {
  const override = useComponentOverride('CollapsibleWidgetGroup');
  const [expanded, setExpanded] = useState<boolean>(defaultExpanded);

  const toggle = () => {
    const next = !expanded;
    setExpanded(next);
    onToggle?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('CollapsibleWidgetGroup', { expanded }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3 border'),
    overrideClassName: override?.className,
    userClassName: className,
    baseStyle: STYLE_BORDER_DIVIDER,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            role="img"
            className="prism-chip p-1 rounded-md cursor-grab"
            aria-label="Drag widget group handle"
            style={STYLE_TEXT_SECONDARY}
          >
            <GripVertical className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={toggle}
            className="flex items-center gap-1.5 text-left cursor-pointer min-w-0"
          >
            {expanded ? (
              <ChevronDown className="w-4 h-4 shrink-0" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
            ) : (
              <ChevronRight className="w-4 h-4 shrink-0" style={STYLE_TEXT_SECONDARY} aria-hidden="true" />
            )}
            <h3 className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              {title}
            </h3>
          </button>
        </div>
        {subtitle ? (
          <span className="prism-chip px-2 py-0.5 rounded-lg text-[11px] font-mono shrink-0" style={STYLE_TEXT_SECONDARY}>
            {subtitle}
          </span>
        ) : null}
      </div>

      {expanded ? (
        <div className="pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
          {children ?? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
              <div className="prism-well rounded-xl p-3">
                <span style={STYLE_TEXT_SECONDARY}>Throughput</span>
                <div className="text-base font-bold mt-1" style={STYLE_TEXT_PRIMARY}>2,840 req/s</div>
              </div>
              <div className="prism-well rounded-xl p-3">
                <span style={STYLE_TEXT_SECONDARY}>P99 Latency</span>
                <div className="text-base font-bold mt-1" style={STYLE_TEXT_PRIMARY}>248 ms</div>
              </div>
              <div className="prism-well rounded-xl p-3">
                <span style={STYLE_TEXT_SECONDARY}>Error Rate</span>
                <div className="text-base font-bold mt-1" style={STYLE_TEXT_PRIMARY}>0.42%</div>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

export const CollapsibleWidgetGroup = /*#__PURE__*/ memoWithDisplayName(
  CollapsibleWidgetGroupInner,
  'CollapsibleWidgetGroup'
);
