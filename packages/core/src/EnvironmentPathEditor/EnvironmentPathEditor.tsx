'use client';

import { useState } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface EnvPathEntry {
  readonly id: string;
  readonly key?: string;
  readonly value: string;
}

type EnvironmentPathEditorBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface EnvironmentPathEditorProps extends EnvironmentPathEditorBaseProps {
  /** Heading (default: `'Environment & Include Paths'`). */
  title?: string;
  /** `'paths'` renders ordered directory rows (`PATH`/include dirs); `'variables'` renders `KEY = VALUE` pairs. */
  mode?: 'paths' | 'variables';
  /** Ordered list of entries. */
  entries: ReadonlyArray<EnvPathEntry>;
  /** Fired whenever entries are added, edited, removed, or reordered. */
  onChange: (next: EnvPathEntry[]) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('environment-path-editor');

function EnvironmentPathEditorInner({
  title = 'Environment & Include Paths',
  mode = 'paths',
  entries,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: EnvironmentPathEditorProps) {
  const override = useComponentOverride('EnvironmentPathEditor');
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.id ?? '');
  const selectedIdx = entries.findIndex((e) => e.id === selectedId);

  const addEntry = () => {
    const nextIdx = entries.length + 1;
    const item: EnvPathEntry =
      mode === 'variables'
        ? { id: `env-${nextIdx}`, key: `VAR_${nextIdx}`, value: '' }
        : { id: `path-${nextIdx}`, value: '$(ProjectDir)\\include' };
    onChange([...entries, item]);
    setSelectedId(item.id);
  };

  const removeEntry = (id: string) => {
    onChange(entries.filter((e) => e.id !== id));
  };

  const moveSelected = (delta: -1 | 1) => {
    if (selectedIdx < 0) return;
    const targetIdx = selectedIdx + delta;
    if (targetIdx < 0 || targetIdx >= entries.length) return;
    const copy = [...entries];
    const [moved] = copy.splice(selectedIdx, 1);
    if (!moved) return;
    copy.splice(targetIdx, 0, moved);
    onChange(copy);
  };

  const updateEntry = (id: string, patch: Partial<EnvPathEntry>) => {
    onChange(entries.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const merged = mergeProps({
    themeTarget: themeProps('EnvironmentPathEditor', { mode }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 space-y-2.5`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label={title} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
          {title}
        </span>
        <div className="inline-flex flex-wrap gap-1">
          <button
            type="button"
            onClick={addEntry}
            className="prism-btn-primary prism-focus-prismatic rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer"
          >
            + Add
          </button>
          <button
            type="button"
            aria-label="Move entry up"
            disabled={selectedIdx <= 0}
            onClick={() => moveSelected(-1)}
            className="prism-btn-secondary prism-focus-prismatic rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Move Up
          </button>
          <button
            type="button"
            aria-label="Move entry down"
            disabled={selectedIdx < 0 || selectedIdx >= entries.length - 1}
            onClick={() => moveSelected(1)}
            className="prism-btn-secondary prism-focus-prismatic rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Move Down
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        {entries.map((entry, idx) => {
          const isSelected = entry.id === selectedId;
          return (
            <div
              key={entry.id}
              onClick={() => setSelectedId(entry.id)}
              className={`rounded-xl px-2.5 py-1.5 flex flex-wrap items-center gap-2 ${
                isSelected ? 'prism-crystal' : 'prism-well'
              }`}
            >
              <span className="text-[10px] font-mono w-5 shrink-0" style={STYLE_TEXT_SECONDARY}>
                {idx + 1}.
              </span>
              {mode === 'variables' ? (
                <input
                  type="text"
                  aria-label={`Variable key ${idx + 1}`}
                  value={entry.key ?? ''}
                  onChange={(e) => updateEntry(entry.id, { key: e.target.value })}
                  className="prism-well rounded-lg px-2 py-1 text-xs font-mono w-32"
                  style={STYLE_TEXT_PRIMARY}
                />
              ) : null}
              <input
                type="text"
                aria-label={`Entry value ${idx + 1}`}
                value={entry.value}
                onChange={(e) => updateEntry(entry.id, { value: e.target.value })}
                className="prism-well rounded-lg px-2 py-1 text-xs font-mono flex-1 min-w-[140px]"
                style={STYLE_TEXT_PRIMARY}
              />
              <button
                type="button"
                aria-label={`Remove entry ${idx + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  removeEntry(entry.id);
                }}
                className="prism-btn-secondary prism-focus-prismatic rounded-full px-2 py-0.5 text-[11px] cursor-pointer"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const EnvironmentPathEditor = /*#__PURE__*/ memoWithDisplayName(
  EnvironmentPathEditorInner,
  'EnvironmentPathEditor'
);
