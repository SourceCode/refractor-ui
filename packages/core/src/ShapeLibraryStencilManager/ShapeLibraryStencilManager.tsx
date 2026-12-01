'use client';

import { useState } from 'react';
import { Shapes, Search, X } from 'lucide-react';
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

export interface StencilShapeItem {
  id: string;
  label: string;
  packId: string;
}

export interface StencilShapePack {
  id: string;
  name: string;
  pinned: boolean;
  items: ReadonlyArray<StencilShapeItem>;
}

export interface ShapeLibraryStencilManagerProps extends BaseProps<HTMLDivElement> {
  /** Initial stencil library packs. */
  defaultPacks?: ReadonlyArray<StencilShapePack>;
  /** Fired when a pack is pinned or hidden for the document. */
  onTogglePack?: (packId: string, pinned: boolean) => void;
  /** Fired when a stencil item is clicked to insert onto the canvas. */
  onInsertStencil?: (item: StencilShapeItem) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('shape-library-stencil-manager');

const DEFAULT_PACKS: ReadonlyArray<StencilShapePack> = [
  {
    id: 'flowchart',
    name: 'Flowchart',
    pinned: true,
    items: [
      { id: 'fc-process', label: 'Process', packId: 'flowchart' },
      { id: 'fc-decision', label: 'Decision', packId: 'flowchart' },
      { id: 'fc-terminator', label: 'Terminator', packId: 'flowchart' },
    ],
  },
  {
    id: 'uml',
    name: 'UML',
    pinned: true,
    items: [
      { id: 'uml-class', label: 'Class Box', packId: 'uml' },
      { id: 'uml-actor', label: 'Actor', packId: 'uml' },
    ],
  },
  {
    id: 'erd',
    name: 'ERD',
    pinned: false,
    items: [
      { id: 'erd-entity', label: 'Entity Table', packId: 'erd' },
      { id: 'erd-relation', label: 'Relationship', packId: 'erd' },
    ],
  },
  {
    id: 'bpmn',
    name: 'BPMN',
    pinned: false,
    items: [
      { id: 'bpmn-task', label: 'User Task', packId: 'bpmn' },
      { id: 'bpmn-gateway', label: 'Exclusive Gateway', packId: 'bpmn' },
    ],
  },
  {
    id: 'cloud-architecture',
    name: 'Cloud Architecture',
    pinned: true,
    items: [
      { id: 'cloud-lb', label: 'Load Balancer', packId: 'cloud-architecture' },
      { id: 'cloud-db', label: 'Managed DB', packId: 'cloud-architecture' },
    ],
  },
  {
    id: 'wireframes',
    name: 'Wireframes',
    pinned: false,
    items: [
      { id: 'wf-browser', label: 'Browser Frame', packId: 'wireframes' },
      { id: 'wf-modal', label: 'Modal Card', packId: 'wireframes' },
    ],
  },
];

function ShapeLibraryStencilManagerInner({
  defaultPacks = DEFAULT_PACKS,
  onTogglePack,
  onInsertStencil,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ShapeLibraryStencilManagerProps) {
  const override = useComponentOverride('ShapeLibraryStencilManager');
  const [packs, setPacks] = useState<ReadonlyArray<StencilShapePack>>(() =>
    defaultPacks.map((pack) => ({ ...pack, items: [...pack.items] }))
  );
  const [query, setQuery] = useState<string>('');
  const [lastInserted, setLastInserted] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const togglePack = (packId: string) => {
    let nextPinned = false;
    setPacks((prev) =>
      prev.map((pack) => {
        if (pack.id !== packId) return pack;
        nextPinned = !pack.pinned;
        return { ...pack, pinned: nextPinned };
      })
    );
    onTogglePack?.(packId, nextPinned);
  };

  const handleInsert = (item: StencilShapeItem) => {
    setLastInserted(item.label);
    onInsertStencil?.(item);
  };

  const visiblePacks = packs.filter((pack) => {
    if (!pack.pinned && !normalizedQuery) return false;
    if (!normalizedQuery) return true;
    return (
      pack.name.toLowerCase().includes(normalizedQuery) ||
      pack.items.some((item) => item.label.toLowerCase().includes(normalizedQuery))
    );
  });

  const merged = mergeProps({
    themeTarget: themeProps('ShapeLibraryStencilManager', { packCount: packs.length }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-sm'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Shapes className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_PRIMARY}>
            Shape Stencils
          </span>
        </div>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {packs.filter((p) => p.pinned).length} pinned
        </span>
      </div>

      <div
        className="prism-chip h-8 px-2.5 rounded-xl border flex items-center gap-1.5"
        style={STYLE_BORDER_DIVIDER}
      >
        <Search className="w-3.5 h-3.5 block shrink-0 prism-contain-box" style={STYLE_TEXT_SECONDARY} aria-hidden="true" />
        <input
          type="text"
          aria-label="Search shape stencils"
          placeholder="Search Flowchart, UML, Cloud..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 min-w-0 bg-transparent text-xs focus-visible:outline-none"
          style={STYLE_TEXT_PRIMARY}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear stencil search"
            onClick={() => setQuery('')}
            className="w-5 h-5 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_TEXT_SECONDARY}
          >
            <X className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
          Libraries
        </span>
        <div className="flex flex-wrap gap-1.5">
          {packs.map((pack) => (
            <label
              key={pack.id}
              className="prism-chip px-2 py-1 rounded-lg border text-xs flex items-center gap-1.5 cursor-pointer"
              style={STYLE_BORDER_DIVIDER}
            >
              <input
                type="checkbox"
                aria-label={`Pin ${pack.name} library`}
                checked={pack.pinned}
                onChange={() => togglePack(pack.id)}
                className="cursor-pointer"
              />
              <span className="select-none" style={STYLE_TEXT_PRIMARY}>
                {pack.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
        {visiblePacks.length === 0 ? (
          <p className="text-xs text-center py-3" style={STYLE_TEXT_SECONDARY}>
            No matching stencils found.
          </p>
        ) : (
          visiblePacks.map((pack) => {
            const matchingItems = normalizedQuery
              ? pack.items.filter(
                  (item) =>
                    item.label.toLowerCase().includes(normalizedQuery) ||
                    pack.name.toLowerCase().includes(normalizedQuery)
                )
              : pack.items;
            return (
              <div key={pack.id} className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold" style={STYLE_TEXT_SECONDARY}>
                  {pack.name}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {matchingItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleInsert(item)}
                      className="prism-chip h-8 px-2.5 rounded-xl border text-xs font-medium text-left truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                      style={STYLE_BORDER_DIVIDER}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>

      {lastInserted && (
        <div role="status" aria-live="polite" className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          Inserted: {lastInserted}
        </div>
      )}
    </div>
  );
}

export const ShapeLibraryStencilManager = /*#__PURE__*/ memoWithDisplayName(
  ShapeLibraryStencilManagerInner,
  'ShapeLibraryStencilManager'
);
