'use client';

import { useCallback, useId, useMemo, useState } from 'react';
import { CheckSquare, CreditCard, RefreshCw, Shapes, StickyNote } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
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

export type TransformableObjectKind = 'sticky' | 'shape' | 'card' | 'checklist';

export interface ObjectTypeTransformerProps extends BaseProps<HTMLDivElement> {
  /** Controlled object type (`'sticky' | 'shape' | 'card' | 'checklist'`). */
  objectType?: TransformableObjectKind;
  /** Initial uncontrolled object type (defaults to `'sticky'`). */
  defaultObjectType?: TransformableObjectKind;
  /** Callback invoked when the object transforms to a new type. */
  onTransform?: (nextType: TransformableObjectKind, preservedText: string) => void;
  /** Controlled text content preserved across transformations. */
  text?: string;
  /** Initial uncontrolled text content. */
  defaultText?: string;
  /** Callback when the user edits the object text. */
  onTextChange?: (nextText: string) => void;
  /** Disables type switching and text editing. */
  disabled?: boolean;
}

const DEFAULT_TEXT = 'Audit glass contrast tokens\nVerify keyboard focus rings\nShip release notes';

const TYPES: ReadonlyArray<{ id: TransformableObjectKind; label: string }> = [
  { id: 'sticky', label: 'Sticky' },
  { id: 'shape', label: 'Shape' },
  { id: 'card', label: 'Card' },
  { id: 'checklist', label: 'Checklist' },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('object-type-transformer');

function renderTypeIcon(kind: TransformableObjectKind) {
  switch (kind) {
    case 'sticky':
      return <StickyNote aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
    case 'shape':
      return <Shapes aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
    case 'card':
      return <CreditCard aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
    case 'checklist':
      return <CheckSquare aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
  }
}

function ObjectTypeTransformerInner({
  objectType,
  defaultObjectType = 'sticky',
  onTransform,
  text,
  defaultText = DEFAULT_TEXT,
  onTextChange,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: ObjectTypeTransformerProps) {
  const override = useComponentOverride('ObjectTypeTransformer');
  const headingId = useId();
  const textareaId = useId();

  const [activeType, setActiveType] = useControllableState<TransformableObjectKind>({
    value: objectType,
    defaultValue: defaultObjectType,
  });

  const [content, setContent] = useControllableState<string>({
    value: text,
    defaultValue: defaultText,
    onChange: onTextChange,
  });

  const [checkedLineIds, setCheckedLineIds] = useState<ReadonlyArray<string>>([]);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const lines = useMemo<ReadonlyArray<{ id: string; text: string }>>(() => {
    const counts = new Map<string, number>();
    return content
      .split('\n')
      .filter((line) => line.trim().length > 0)
      .map((line) => {
        const seen = (counts.get(line) ?? 0) + 1;
        counts.set(line, seen);
        return { id: `${line}#${seen}`, text: line };
      });
  }, [content]);

  const handleSelectType = useCallback(
    (nextType: TransformableObjectKind) => {
      if (disabled || nextType === activeType) {
        return;
      }
      setActiveType(nextType);
      setStatusMessage(`Transformed object to ${nextType} while preserving text`);
      onTransform?.(nextType, content);
    },
    [activeType, content, disabled, onTransform, setActiveType]
  );

  const toggleChecklistLine = useCallback(
    (lineId: string) => {
      if (disabled) {
        return;
      }
      setCheckedLineIds((prev) =>
        prev.includes(lineId) ? prev.filter((id) => id !== lineId) : [...prev, lineId]
      );
    },
    [disabled]
  );

  const merged = mergeProps({
    themeTarget: themeProps('ObjectTypeTransformer', {
      objectType: activeType,
      disabled,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab flex flex-col gap-3 p-4 w-full max-w-full min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div
      ref={ref}
      role="region"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : headingId}
      {...rest}
      {...merged}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            <RefreshCw className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Object Type Transformer
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              Convert in place while preserving text
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Target object type"
          className="prism-well p-1 rounded-full inline-flex flex-wrap items-center gap-1"
        >
          {TYPES.map((item) => {
            const selected = activeType === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={disabled}
                aria-pressed={selected}
                data-testid={`transform-btn-${item.id}`}
                onClick={() => handleSelectType(item.id)}
                className={cx(
                  'prism-focus-ring h-7 px-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
                  selected ? 'prism-crystal' : 'border-transparent'
                )}
                style={{
                  color: selected ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
                  borderColor: selected ? 'var(--prism-primary-main)' : 'transparent',
                }}
              >
                {renderTypeIcon(item.id)}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          data-testid="transformer-preview"
          data-object-type={activeType}
          className={cx(
            'prism-crystal p-3.5 border min-h-[124px] flex flex-col justify-center gap-1.5',
            activeType === 'shape' ? 'rounded-full text-center items-center px-6' : 'rounded-xl'
          )}
          style={{
            borderColor:
              activeType === 'sticky'
                ? 'var(--prism-warning-main)'
                : 'var(--prism-primary-main)',
            color: 'var(--prism-text-primary)',
          }}
        >
          {activeType === 'card' && (
            <span className="text-[11px] font-semibold uppercase tracking-wide" style={STYLE_PRIMARY_MAIN}>
              Work Card
            </span>
          )}

          {activeType === 'checklist' ? (
            <ul className="flex flex-col gap-1.5 w-full">
              {lines.map((line) => {
                const isChecked = checkedLineIds.includes(line.id);
                return (
                  <li key={line.id} className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      disabled={disabled}
                      checked={isChecked}
                      onChange={() => toggleChecklistLine(line.id)}
                      className="accent-[var(--prism-primary-main)] cursor-pointer disabled:cursor-not-allowed"
                    />
                    <span className={isChecked ? 'line-through opacity-60' : undefined}>{line.text}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-xs whitespace-pre-line">{content}</p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={textareaId} className="text-xs font-medium" style={STYLE_TEXT_SECONDARY}>
            Preserved Text
          </label>
          <textarea
            id={textareaId}
            rows={4}
            disabled={disabled}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="prism-well prism-focus-ring rounded-xl p-2.5 text-xs border resize-none disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              ...STYLE_BORDER_DIVIDER,
              color: 'var(--prism-text-primary)',
            }}
          />
        </div>
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {statusMessage || `Active format: ${activeType}`}
      </div>
    </div>
  );
}

export const ObjectTypeTransformer = /*#__PURE__*/ memoWithDisplayName(
  ObjectTypeTransformerInner,
  'ObjectTypeTransformer'
);
