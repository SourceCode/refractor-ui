'use client';

import { useMemo, useState } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type ObjectPropertySortMode = 'categorized' | 'alphabetical';

export interface ObjectPropertyField {
  readonly key: string;
  readonly label: string;
  readonly category: string;
  readonly description: string;
  readonly kind: 'text' | 'number' | 'boolean' | 'enum';
  readonly value: string | number | boolean;
  readonly options?: ReadonlyArray<string>;
}

export interface InspectableObjectEntry {
  readonly id: string;
  readonly name: string;
  readonly typeName: string;
  readonly fields: ReadonlyArray<ObjectPropertyField>;
}

export interface ObjectPropertyGridProps extends BaseProps<HTMLDivElement> {
  /** Inspectable objects selectable from the top dropdown. */
  objects: ReadonlyArray<InspectableObjectEntry>;
  /** Controlled active object id. */
  activeObjectId?: string;
  /** Fired when active object switches. */
  onActiveObjectChange?: (id: string) => void;
  /** Initial sort mode (`'categorized' | 'alphabetical'`, default: `'categorized'`). */
  defaultSortMode?: ObjectPropertySortMode;
  /** Fired when a property value is edited. */
  onPropertyChange?: (objectId: string, fieldKey: string, nextValue: string | number | boolean) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('object-property-grid');

function ObjectPropertyGridInner({
  objects,
  activeObjectId,
  onActiveObjectChange,
  defaultSortMode = 'categorized',
  onPropertyChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ObjectPropertyGridProps) {
  const override = useComponentOverride('ObjectPropertyGrid');
  const [internalObjId, setInternalObjId] = useState<string>(objects[0]?.id ?? '');
  const [sortMode, setSortMode] = useState<ObjectPropertySortMode>(defaultSortMode);
  const [selectedFieldKey, setSelectedFieldKey] = useState<string>(
    objects[0]?.fields[0]?.key ?? ''
  );

  const resolvedObjId = activeObjectId ?? internalObjId;
  const activeObject = objects.find((o) => o.id === resolvedObjId) ?? objects[0];

  const groupedFields = useMemo(() => {
    const fields = activeObject?.fields ?? [];
    if (sortMode === 'alphabetical') {
      const sorted = [...fields].sort((a, b) => a.label.localeCompare(b.label));
      return [{ category: 'All Properties (A–Z)', items: sorted }];
    }
    const map = new Map<string, ObjectPropertyField[]>();
    for (const f of fields) {
      const bucket = map.get(f.category) ?? [];
      bucket.push(f);
      map.set(f.category, bucket);
    }
    return Array.from(map.entries()).map(([category, items]) => ({ category, items }));
  }, [activeObject, sortMode]);

  const activeField =
    activeObject?.fields.find((f) => f.key === selectedFieldKey) ?? activeObject?.fields[0];

  const merged = mergeProps({
    themeTarget: themeProps('ObjectPropertyGrid', { sortMode }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden flex flex-col`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Object Property Grid" {...rest} {...merged}>
      <div
        className="px-3 py-2 border-b flex flex-wrap items-center justify-between gap-2"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <select
          aria-label="Active inspected object"
          value={activeObject?.id ?? ''}
          onChange={(e) => {
            if (activeObjectId === undefined) setInternalObjId(e.target.value);
            onActiveObjectChange?.(e.target.value);
          }}
          className="prism-crystal prism-focus-prismatic rounded-lg px-2 py-1 text-xs font-medium flex-1 min-w-[140px] cursor-pointer"
          style={STYLE_TEXT_PRIMARY}
        >
          {objects.map((obj) => (
            <option key={obj.id} value={obj.id}>
              {obj.name} ({obj.typeName})
            </option>
          ))}
        </select>

        <div className="inline-flex gap-1" role="group" aria-label="Property sort mode">
          <button
            type="button"
            aria-pressed={sortMode === 'categorized'}
            onClick={() => setSortMode('categorized')}
            className={`prism-focus-prismatic rounded-full px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
              sortMode === 'categorized' ? 'prism-btn-primary' : 'prism-btn-secondary'
            }`}
          >
            Categorized
          </button>
          <button
            type="button"
            aria-pressed={sortMode === 'alphabetical'}
            onClick={() => setSortMode('alphabetical')}
            className={`prism-focus-prismatic rounded-full px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
              sortMode === 'alphabetical' ? 'prism-btn-primary' : 'prism-btn-secondary'
            }`}
          >
            A–Z
          </button>
        </div>
      </div>

      <div className="overflow-x-auto max-h-[260px] overflow-y-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--prism-border-divider)' }}>
              <th className="text-left px-3 py-1.5 font-semibold w-1/2" style={STYLE_TEXT_SECONDARY}>
                Property
              </th>
              <th className="text-left px-3 py-1.5 font-semibold w-1/2" style={STYLE_TEXT_SECONDARY}>
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {groupedFields.map((group) => (
              <tr key={`group-${group.category}`}>
                <td colSpan={2} className="p-0">
                  <div
                    className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wide prism-well"
                    style={STYLE_TEXT_SECONDARY}
                  >
                    {group.category}
                  </div>
                  {group.items.map((field) => {
                    const isSelected = activeField?.key === field.key;
                    return (
                      <div
                        key={field.key}
                        onClick={() => setSelectedFieldKey(field.key)}
                        className={`grid grid-cols-2 border-b items-center ${
                          isSelected ? 'prism-crystal' : ''
                        }`}
                        style={{ borderColor: 'var(--prism-border-divider)' }}
                      >
                        <div className="px-3 py-1.5 truncate font-medium" style={STYLE_TEXT_PRIMARY}>
                          {field.label}
                        </div>
                        <div className="px-2 py-1">
                          {field.kind === 'boolean' ? (
                            <input
                              type="checkbox"
                              aria-label={field.label}
                              checked={Boolean(field.value)}
                              onChange={(e) =>
                                activeObject &&
                                onPropertyChange?.(activeObject.id, field.key, e.target.checked)
                              }
                            />
                          ) : field.kind === 'enum' && field.options ? (
                            <select
                              aria-label={field.label}
                              value={String(field.value)}
                              onChange={(e) =>
                                activeObject &&
                                onPropertyChange?.(activeObject.id, field.key, e.target.value)
                              }
                              className="w-full bg-transparent text-xs focus-visible:outline-none"
                              style={STYLE_TEXT_PRIMARY}
                            >
                              {field.options.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={field.kind === 'number' ? 'number' : 'text'}
                              aria-label={field.label}
                              value={String(field.value)}
                              onChange={(e) => {
                                if (!activeObject) return;
                                const next =
                                  field.kind === 'number' ? Number(e.target.value) : e.target.value;
                                onPropertyChange?.(activeObject.id, field.key, next);
                              }}
                              className="w-full bg-transparent text-xs font-mono focus-visible:outline-none"
                              style={STYLE_TEXT_PRIMARY}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className="px-3 py-2.5 border-t prism-well min-h-[54px]"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        {activeField ? (
          <>
            <div className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
              {activeField.label}
            </div>
            <p className="text-[11px] mt-0.5" style={STYLE_TEXT_SECONDARY}>
              {activeField.description}
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}

export const ObjectPropertyGrid = /*#__PURE__*/ memoWithDisplayName(
  ObjectPropertyGridInner,
  'ObjectPropertyGrid'
);
