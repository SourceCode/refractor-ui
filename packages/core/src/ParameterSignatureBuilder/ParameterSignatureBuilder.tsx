'use client';

import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type ParameterModifier = 'in' | 'out' | 'const' | 'optional';

export interface ParameterSignatureRow {
  readonly id: string;
  readonly name: string;
  readonly dataType: string;
  readonly defaultValue: string;
  readonly modifiers: ReadonlyArray<ParameterModifier>;
}

type ParameterSignatureBuilderBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface ParameterSignatureBuilderProps extends ParameterSignatureBuilderBaseProps {
  /** Function, struct, or component identifier shown in the live signature preview. */
  symbolName?: string;
  /** Structured parameter rows. */
  parameters: ReadonlyArray<ParameterSignatureRow>;
  /** Fired whenever parameter rows are added, edited, or removed. */
  onChange: (next: ParameterSignatureRow[]) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('parameter-signature-builder');
const ALL_MODIFIERS: ReadonlyArray<ParameterModifier> = /*#__PURE__*/ Object.freeze([
  'in',
  'out',
  'const',
  'optional',
]);

export function formatSignaturePreview(
  symbolName: string,
  parameters: ReadonlyArray<ParameterSignatureRow>
): string {
  const formatted = parameters.map((p) => {
    const mods = p.modifiers.filter((m) => m !== 'optional').join(' ');
    const optMark = p.modifiers.includes('optional') ? '?' : '';
    const prefix = mods ? `${mods} ` : '';
    const def = p.defaultValue.trim() ? ` = ${p.defaultValue.trim()}` : '';
    return `${prefix}${p.name || 'arg'}${optMark}: ${p.dataType || 'string'}${def}`;
  });
  return `${symbolName}(${formatted.join(', ')})`;
}

function ParameterSignatureBuilderInner({
  symbolName = 'configureSurface',
  parameters,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ParameterSignatureBuilderProps) {
  const override = useComponentOverride('ParameterSignatureBuilder');

  const updateRow = (id: string, patch: Partial<ParameterSignatureRow>) => {
    onChange(parameters.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const toggleModifier = (row: ParameterSignatureRow, mod: ParameterModifier) => {
    const has = row.modifiers.includes(mod);
    const nextMods = has ? row.modifiers.filter((m) => m !== mod) : [...row.modifiers, mod];
    updateRow(row.id, { modifiers: nextMods });
  };

  const addRow = () => {
    const idx = parameters.length + 1;
    onChange([
      ...parameters,
      { id: `param-${idx}`, name: `param${idx}`, dataType: 'number', defaultValue: '0', modifiers: [] },
    ]);
  };

  const removeRow = (id: string) => {
    onChange(parameters.filter((row) => row.id !== id));
  };

  const merged = mergeProps({
    themeTarget: themeProps('ParameterSignatureBuilder'),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 space-y-3`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Type and Parameter Signature Builder" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
          Parameter Signature Builder
        </span>
        <button
          type="button"
          onClick={addRow}
          className="prism-btn-primary prism-focus-prismatic rounded-full px-3 py-1 text-xs cursor-pointer"
        >
          + Add Parameter
        </button>
      </div>

      <div className="space-y-2">
        {parameters.map((row) => (
          <div key={row.id} className="prism-well rounded-xl p-2.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <input
              type="text"
              aria-label={`Parameter name ${row.id}`}
              value={row.name}
              onChange={(e) => updateRow(row.id, { name: e.target.value })}
              placeholder="name"
              className="sm:col-span-3 prism-crystal rounded-lg px-2 py-1 text-xs font-mono"
              style={STYLE_TEXT_PRIMARY}
            />
            <input
              type="text"
              aria-label={`Parameter type ${row.id}`}
              value={row.dataType}
              onChange={(e) => updateRow(row.id, { dataType: e.target.value })}
              placeholder="type"
              className="sm:col-span-3 prism-crystal rounded-lg px-2 py-1 text-xs font-mono"
              style={STYLE_TEXT_PRIMARY}
            />
            <input
              type="text"
              aria-label={`Default value ${row.id}`}
              value={row.defaultValue}
              onChange={(e) => updateRow(row.id, { defaultValue: e.target.value })}
              placeholder="default"
              className="sm:col-span-2 prism-crystal rounded-lg px-2 py-1 text-xs font-mono"
              style={STYLE_TEXT_PRIMARY}
            />
            <div className="sm:col-span-3 flex flex-wrap gap-1">
              {ALL_MODIFIERS.map((mod) => {
                const active = row.modifiers.includes(mod);
                return (
                  <button
                    key={mod}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleModifier(row, mod)}
                    className={`prism-focus-prismatic rounded-full px-2 py-0.5 text-[10px] font-mono cursor-pointer ${
                      active ? 'prism-btn-primary' : 'prism-btn-secondary'
                    }`}
                  >
                    {mod}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              aria-label={`Remove ${row.name}`}
              onClick={() => removeRow(row.id)}
              className="sm:col-span-1 prism-btn-secondary prism-focus-prismatic rounded-full px-2 py-0.5 text-[11px] cursor-pointer"
            >
              Del
            </button>
          </div>
        ))}
      </div>

      <code
        className="block prism-well rounded-xl px-3 py-2 text-xs font-mono overflow-x-auto"
        style={STYLE_TEXT_SECONDARY}
      >
        {formatSignaturePreview(symbolName, parameters)}
      </code>
    </div>
  );
}

export const ParameterSignatureBuilder = /*#__PURE__*/ memoWithDisplayName(
  ParameterSignatureBuilderInner,
  'ParameterSignatureBuilder'
);
