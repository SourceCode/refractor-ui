'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface ToolboxWidgetItem {
  readonly id: string;
  readonly label: string;
  readonly category: string;
  readonly kind?: string;
}

export interface ComponentToolboxPaletteProps extends BaseProps<HTMLDivElement> {
  /** Heading for the vertical widget palette (default: `'Toolbox'`). */
  title?: string;
  /** Draggable UI control items grouped by category. */
  items: ReadonlyArray<ToolboxWidgetItem>;
  /** Fired when a widget is clicked or dragged onto a canvas. */
  onSelectWidget?: (item: ToolboxWidgetItem) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('component-toolbox-palette');

function ComponentToolboxPaletteInner({
  title = 'Toolbox',
  items,
  onSelectWidget,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ComponentToolboxPaletteProps) {
  const override = useComponentOverride('ComponentToolboxPalette');
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set());

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, ToolboxWidgetItem[]>();
    for (const item of items) {
      if (q && !item.label.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) {
        continue;
      }
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [items, query]);

  const toggleGroup = (category: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  };

  const merged = mergeProps({
    themeTarget: themeProps('ComponentToolboxPalette'),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3 flex flex-col gap-2.5 w-full max-w-[260px]`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label={title} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
          {title}
        </span>
        <span className="text-[10px] font-mono tabular-nums" style={STYLE_TEXT_SECONDARY}>
          {items.length} controls
        </span>
      </div>

      <input
        type="search"
        aria-label="Filter toolbox controls"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter controls…"
        className="prism-well rounded-xl px-2.5 py-1.5 text-xs"
        style={STYLE_TEXT_PRIMARY}
      />

      <div className="space-y-1.5 max-h-[260px] overflow-y-auto">
        {grouped.map(([category, groupItems]) => {
          const isCollapsed = collapsed.has(category);
          return (
            <div key={category} className="space-y-1">
              <button
                type="button"
                aria-expanded={!isCollapsed}
                onClick={() => toggleGroup(category)}
                className="prism-focus-prismatic w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-semibold uppercase tracking-wide rounded-lg cursor-pointer"
                style={STYLE_TEXT_SECONDARY}
              >
                {isCollapsed ? (
                  <ChevronRight aria-hidden="true" className="w-3.5 h-3.5 prism-contain-box" />
                ) : (
                  <ChevronDown aria-hidden="true" className="w-3.5 h-3.5 prism-contain-box" />
                )}
                <span>{category}</span>
              </button>
              {!isCollapsed ? (
                <div className="space-y-1 pl-2">
                  {groupItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer?.setData('application/x-refractor-widget', item.id);
                      }}
                      onClick={() => onSelectWidget?.(item)}
                      className="prism-crystal prism-focus-prismatic w-full rounded-xl px-2.5 py-1.5 text-left text-xs font-medium flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing"
                      style={STYLE_TEXT_PRIMARY}
                    >
                      <span className="truncate">{item.label}</span>
                      {item.kind ? (
                        <span className="text-[10px] font-mono opacity-70" style={STYLE_TEXT_SECONDARY}>
                          {item.kind}
                        </span>
                      ) : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const ComponentToolboxPalette = /*#__PURE__*/ memoWithDisplayName(
  ComponentToolboxPaletteInner,
  'ComponentToolboxPalette'
);
