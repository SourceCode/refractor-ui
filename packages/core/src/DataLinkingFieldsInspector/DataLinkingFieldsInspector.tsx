'use client';

import { useState } from 'react';
import { Database, Eye, EyeOff, Plus, Sigma } from 'lucide-react';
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

export interface LinkedFieldEntry {
  key: string;
  value: string;
  visible: boolean;
  isFormula?: boolean;
}

export interface LinkedDataRecord {
  id: string;
  source: string;
  label: string;
  fields: ReadonlyArray<LinkedFieldEntry>;
}

export interface DataLinkingFieldsInspectorProps extends BaseProps<HTMLDivElement> {
  /** Initial bound dataset records. */
  defaultRecords?: ReadonlyArray<LinkedDataRecord>;
  /** Fired when active record changes. */
  onRecordChange?: (record: LinkedDataRecord) => void;
  /** Fired when a field's visibility is toggled or a formula badge is added. */
  onFieldsChange?: (recordId: string, fields: ReadonlyArray<LinkedFieldEntry>) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('data-linking-fields-inspector');

const DEFAULT_RECORDS: ReadonlyArray<LinkedDataRecord> = [
  {
    id: 'rec-1',
    source: 'services.csv',
    label: 'Checkout API (Row 1)',
    fields: [
      { key: 'owner', value: 'Payments Team', visible: true },
      { key: 'cost', value: '4200', visible: true },
      { key: 'sla', value: '99.95%', visible: false },
      { key: 'total_cost', value: '=SUM(cost)', visible: true, isFormula: true },
    ],
  },
  {
    id: 'rec-2',
    source: 'services.csv',
    label: 'Auth Gateway (Row 2)',
    fields: [
      { key: 'owner', value: 'Identity Core', visible: true },
      { key: 'cost', value: '2850', visible: true },
      { key: 'sla', value: '99.99%', visible: true },
      { key: 'avg_latency', value: '=AVG(p95_ms)', visible: true, isFormula: true },
    ],
  },
];

function DataLinkingFieldsInspectorInner({
  defaultRecords = DEFAULT_RECORDS,
  onRecordChange,
  onFieldsChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: DataLinkingFieldsInspectorProps) {
  const override = useComponentOverride('DataLinkingFieldsInspector');
  const [records, setRecords] = useState<ReadonlyArray<LinkedDataRecord>>(() =>
    defaultRecords.map((rec) => ({ ...rec, fields: rec.fields.map((f) => ({ ...f })) }))
  );
  const [activeRecordId, setActiveRecordId] = useState<string>(defaultRecords[0]?.id ?? '');
  const [formulaDraft, setFormulaDraft] = useState<string>('');

  const activeRecord = records.find((r) => r.id === activeRecordId) ?? records[0];

  const selectRecord = (id: string) => {
    setActiveRecordId(id);
    const found = records.find((r) => r.id === id);
    if (found) {
      onRecordChange?.(found);
    }
  };

  const toggleFieldVisibility = (key: string) => {
    if (!activeRecord) return;
    let updatedFields: ReadonlyArray<LinkedFieldEntry> = [];
    const nextRecords = records.map((rec) => {
      if (rec.id !== activeRecord.id) return rec;
      updatedFields = rec.fields.map((f) => (f.key === key ? { ...f, visible: !f.visible } : f));
      return { ...rec, fields: updatedFields };
    });
    setRecords(nextRecords);
    onFieldsChange?.(activeRecord.id, updatedFields);
  };

  const addFormulaBadge = () => {
    if (!activeRecord) return;
    const trimmed = formulaDraft.trim();
    if (!trimmed) return;
    const normalized = trimmed.startsWith('=') ? trimmed : `=${trimmed}`;
    const newField: LinkedFieldEntry = {
      key: `formula_${activeRecord.fields.length + 1}`,
      value: normalized,
      visible: true,
      isFormula: true,
    };
    let updatedFields: ReadonlyArray<LinkedFieldEntry> = [];
    const nextRecords = records.map((rec) => {
      if (rec.id !== activeRecord.id) return rec;
      updatedFields = [...rec.fields, newField];
      return { ...rec, fields: updatedFields };
    });
    setRecords(nextRecords);
    setFormulaDraft('');
    onFieldsChange?.(activeRecord.id, updatedFields);
  };

  const merged = mergeProps({
    themeTarget: themeProps('DataLinkingFieldsInspector', { recordCount: records.length }),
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
          <Database className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_PRIMARY}>
            Data Linking
          </span>
        </div>
        {activeRecord && (
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-md border" style={STYLE_BORDER_DIVIDER}>
            {activeRecord.source}
          </span>
        )}
      </div>

      {activeRecord && (
        <>
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
              Bound Record
            </span>
            <select
              aria-label="Bound data record"
              value={activeRecord.id}
              onChange={(e) => selectRecord(e.target.value)}
              className="prism-chip h-8 px-2.5 rounded-xl border text-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2"
              style={STYLE_BORDER_DIVIDER}
            >
              {records.map((rec) => (
                <option key={rec.id} value={rec.id}>
                  {rec.label}
                </option>
              ))}
            </select>
          </label>

          <div role="list" aria-label="Linked record fields" className="flex flex-col gap-1.5">
            {activeRecord.fields.map((field) => (
              <div
                key={field.key}
                role="listitem"
                className="prism-chip rounded-xl px-2.5 py-1.5 border flex items-center justify-between gap-2"
                style={STYLE_BORDER_DIVIDER}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  {field.isFormula && (
                    <Sigma
                      className="w-3.5 h-3.5 block shrink-0 prism-contain-box"
                      style={STYLE_PRIMARY_MAIN}
                      aria-hidden="true"
                    />
                  )}
                  <span className="font-mono text-[11px] font-semibold shrink-0" style={STYLE_TEXT_SECONDARY}>
                    {field.key}:
                  </span>
                  <span
                    className={cx(
                      'text-xs truncate',
                      field.isFormula ? 'font-mono px-1.5 py-0.5 rounded-md' : 'font-medium'
                    )}
                    style={field.isFormula ? STYLE_BADGE_PRIMARY : STYLE_TEXT_PRIMARY}
                  >
                    {field.value}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label={`${field.visible ? 'Hide' : 'Show'} field ${field.key}`}
                  aria-pressed={field.visible}
                  onClick={() => toggleFieldVisibility(field.key)}
                  className="w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                  style={field.visible ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
                >
                  {field.visible ? (
                    <Eye className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
                  )}
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1.5 pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
            <input
              type="text"
              aria-label="New inline formula"
              placeholder="=SUM(cost)"
              value={formulaDraft}
              onChange={(e) => setFormulaDraft(e.target.value)}
              onKeyDown={(e) => {
                if (!e.nativeEvent.isComposing && e.key === 'Enter') {
                  e.preventDefault();
                  addFormulaBadge();
                }
              }}
              className="prism-chip flex-1 min-w-0 h-8 px-2.5 rounded-xl border font-mono text-xs focus-visible:outline-none focus-visible:ring-2"
              style={STYLE_BORDER_DIVIDER}
            />
            <button
              type="button"
              onClick={addFormulaBadge}
              disabled={!formulaDraft.trim()}
              className="prism-chip h-8 px-2.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
              style={STYLE_BORDER_DIVIDER}
            >
              <Plus className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
              <span>Formula</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export const DataLinkingFieldsInspector = /*#__PURE__*/ memoWithDisplayName(
  DataLinkingFieldsInspectorInner,
  'DataLinkingFieldsInspector'
);
