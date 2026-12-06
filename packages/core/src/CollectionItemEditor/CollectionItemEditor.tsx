'use client';

import { useState } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface CollectionItemRecord {
  readonly id: string;
  readonly label: string;
  readonly fields: Readonly<Record<string, string>>;
}

type CollectionItemEditorBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface CollectionItemEditorProps extends CollectionItemEditorBaseProps {
  /** Heading for the collection editor (default: `'Collection Item Editor'`). */
  title?: string;
  /** Ordered array of collection items. */
  items: ReadonlyArray<CollectionItemRecord>;
  /** Fired whenever items are added, removed, reordered, or edited. */
  onChange: (nextItems: CollectionItemRecord[]) => void;
  /** Optional factory for creating a new default item when Add is clicked. */
  createItem?: (index: number) => CollectionItemRecord;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('collection-item-editor');

function CollectionItemEditorInner({
  title = 'Collection Item Editor',
  items,
  onChange,
  createItem,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: CollectionItemEditorProps) {
  const override = useComponentOverride('CollectionItemEditor');
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? '');
  const selectedIndex = Math.max(
    0,
    items.findIndex((i) => i.id === selectedId)
  );
  const selectedItem = items[selectedIndex];

  const handleAdd = () => {
    const nextIdx = items.length + 1;
    const item: CollectionItemRecord = createItem
      ? createItem(nextIdx)
      : {
          id: `item-${nextIdx}`,
          label: `Item ${nextIdx}`,
          fields: { name: `Item ${nextIdx}`, value: '' },
        };
    onChange([...items, item]);
    setSelectedId(item.id);
  };

  const handleRemove = () => {
    if (!selectedItem) return;
    const next = items.filter((i) => i.id !== selectedItem.id);
    onChange(next);
    setSelectedId(next[Math.max(0, selectedIndex - 1)]?.id ?? '');
  };

  const handleMove = (delta: -1 | 1) => {
    const targetIdx = selectedIndex + delta;
    if (targetIdx < 0 || targetIdx >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(selectedIndex, 1);
    if (!moved) return;
    copy.splice(targetIdx, 0, moved);
    onChange(copy);
  };

  const updateField = (key: string, val: string) => {
    if (!selectedItem) return;
    const next = items.map((item) =>
      item.id === selectedItem.id
        ? {
            ...item,
            label: key === 'name' && val.trim() ? val : item.label,
            fields: { ...item.fields, [key]: val },
          }
        : item
    );
    onChange(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('CollectionItemEditor'),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden flex flex-col`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label={title} {...rest} {...merged}>
      <div
        className="px-4 py-2.5 border-b flex items-center justify-between gap-2"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <h4 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
          {title}
        </h4>
        <span className="text-[11px] font-mono tabular-nums" style={STYLE_TEXT_SECONDARY}>
          {items.length} items
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] min-h-[190px]">
        <div
          className="p-2.5 border-b md:border-b-0 md:border-r flex flex-col gap-2"
          style={{ borderColor: 'var(--prism-border-divider)' }}
        >
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={handleAdd}
              className="prism-btn-primary prism-focus-prismatic rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer"
            >
              Add
            </button>
            <button
              type="button"
              disabled={!selectedItem}
              onClick={handleRemove}
              className="prism-btn-secondary prism-focus-prismatic rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              Remove
            </button>
            <button
              type="button"
              aria-label="Move item up"
              disabled={selectedIndex <= 0}
              onClick={() => handleMove(-1)}
              className="prism-btn-secondary prism-focus-prismatic rounded-full px-2 py-0.5 text-[11px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              Up
            </button>
            <button
              type="button"
              aria-label="Move item down"
              disabled={selectedIndex >= items.length - 1}
              onClick={() => handleMove(1)}
              className="prism-btn-secondary prism-focus-prismatic rounded-full px-2 py-0.5 text-[11px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              Down
            </button>
          </div>

          <ul role="listbox" aria-label="Collection members" className="space-y-1 flex-1 overflow-y-auto">
            {items.map((item, idx) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <li key={item.id} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    className={`prism-focus-prismatic w-full text-left px-2.5 py-1.5 rounded-lg text-xs truncate cursor-pointer ${
                      isSelected ? 'prism-crystal font-semibold' : 'opacity-80 hover:opacity-100'
                    }`}
                    style={STYLE_TEXT_PRIMARY}
                  >
                    {idx}. {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="p-3.5 space-y-2.5">
          {selectedItem ? (
            Object.entries(selectedItem.fields).map(([fieldKey, fieldVal]) => (
              <label key={fieldKey} className="block space-y-1 text-xs" style={STYLE_TEXT_SECONDARY}>
                <span className="font-medium capitalize">{fieldKey}</span>
                <input
                  type="text"
                  aria-label={`${selectedItem.label} ${fieldKey}`}
                  value={fieldVal}
                  onChange={(e) => updateField(fieldKey, e.target.value)}
                  className="prism-well w-full rounded-xl px-2.5 py-1.5 text-xs font-mono"
                  style={STYLE_TEXT_PRIMARY}
                />
              </label>
            ))
          ) : (
            <p className="text-xs" style={STYLE_TEXT_SECONDARY}>
              Click Add to create the first collection item.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export const CollectionItemEditor = /*#__PURE__*/ memoWithDisplayName(
  CollectionItemEditorInner,
  'CollectionItemEditor'
);
