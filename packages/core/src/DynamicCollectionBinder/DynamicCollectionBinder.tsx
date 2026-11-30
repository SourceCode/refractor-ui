'use client';

import { useState } from 'react';
import { Database, Link2, Unlink2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_PRIMARY_MAIN, STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface CollectionFieldOption {
  id: string;
  label: string;
  collection: string;
  fieldType: 'text' | 'currency' | 'image' | 'author';
  sampleValue: string;
}

type DynamicBinderBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface DynamicCollectionBinderProps extends DynamicBinderBaseProps {
  /** Design slot name being bound (e.g. `Card Title`). */
  slotLabel?: string;
  /** Controlled bound field ID (`null` when unbound/static). */
  boundFieldId?: string | null;
  /** Initial bound field ID when uncontrolled. */
  defaultBoundFieldId?: string | null;
  /** Available live CMS/store fields. */
  fields?: ReadonlyArray<CollectionFieldOption>;
  /** Fired when a field is bound or unbound (`null`). */
  onChange?: (fieldId: string | null) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('dynamic-collection-binder');
const DEFAULT_FIELDS: ReadonlyArray<CollectionFieldOption> = /*#__PURE__*/ Object.freeze([
  { id: 'product.title', label: 'Product Title', collection: 'Storefront Products', fieldType: 'text', sampleValue: 'Optical Glass Desk Lamp' },
  { id: 'product.price', label: 'Price', collection: 'Storefront Products', fieldType: 'currency', sampleValue: '$189.00' },
  { id: 'article.author', label: 'Author', collection: 'Editorial Blog', fieldType: 'author', sampleValue: 'Elena Rostova' },
  { id: 'collection.image', label: 'Collection Image', collection: 'Featured Catalog', fieldType: 'image', sampleValue: '/media/prism-hero.webp' },
]);

function DynamicCollectionBinderInner({
  slotLabel = 'Hero Headline Slot',
  boundFieldId: controlledBound,
  defaultBoundFieldId = 'product.title',
  fields = DEFAULT_FIELDS,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: DynamicCollectionBinderProps) {
  const override = useComponentOverride('DynamicCollectionBinder');
  const [internalBound, setInternalBound] = useState<string | null>(defaultBoundFieldId);
  const [open, setOpen] = useState<boolean>(true);

  const activeBoundId = controlledBound !== undefined ? controlledBound : internalBound;
  const boundField = fields.find((f) => f.id === activeBoundId) ?? null;

  const selectField = (fieldId: string | null) => {
    if (controlledBound === undefined) setInternalBound(fieldId);
    onChange?.(fieldId);
  };

  const merged = mergeProps({
    themeTarget: themeProps('DynamicCollectionBinder', { bound: boundField !== null }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 flex flex-col gap-3 w-full max-w-md`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Dynamic Collection Binder" {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Database aria-hidden="true" className="w-4 h-4 shrink-0" style={boundField ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY} />
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              {slotLabel}
            </span>
            <span className="text-[11px] font-mono truncate" style={STYLE_TEXT_SECONDARY}>
              {boundField ? `Bound: ${boundField.label}` : 'Static value (unbound)'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="prism-btn-primary prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <Link2 aria-hidden="true" className="w-3 h-3" />
            <span>{open ? 'Hide Fields' : 'Bind Field'}</span>
          </button>
          {boundField ? (
            <button
              type="button"
              aria-label="Unbind dynamic field"
              onClick={() => selectField(null)}
              className="prism-btn-secondary prism-focus-ring p-1.5 rounded-full cursor-pointer"
            >
              <Unlink2 aria-hidden="true" className="w-3.5 h-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {open ? (
        <div role="listbox" aria-label="Available CMS fields" className="prism-well rounded-xl p-2 flex flex-col gap-1.5">
          {fields.map((field) => {
            const isSelected = field.id === activeBoundId;
            return (
              <button
                key={field.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => selectField(field.id)}
                className={cx(
                  'prism-focus-ring rounded-lg px-2.5 py-2 text-left flex items-center justify-between gap-2 cursor-pointer',
                  isSelected ? 'prism-btn-primary' : 'prism-crystal'
                )}
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-semibold truncate">{field.label}</span>
                  <span className="text-[10px] opacity-80 truncate">
                    {field.collection} · {field.sampleValue}
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-black/10 shrink-0">
                  {field.fieldType}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export const DynamicCollectionBinder = /*#__PURE__*/ memoWithDisplayName(
  DynamicCollectionBinderInner,
  'DynamicCollectionBinder'
);
