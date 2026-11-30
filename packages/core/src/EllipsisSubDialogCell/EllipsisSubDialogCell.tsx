'use client';

import { useState, type ReactNode } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SubDialogEditorKind = 'font' | 'color' | 'path' | 'collection';

export interface EllipsisSubDialogCellProps extends BaseProps<HTMLDivElement> {
  /** Property name shown in the left column. */
  propertyName: string;
  /** Current formatted value displayed in the value cell. */
  value: string;
  /** Complex editor kind (`'font' | 'color' | 'path' | 'collection'`). */
  editorKind?: SubDialogEditorKind;
  /** Optional custom modal body rendered when the `...` dialog opens. */
  renderDialogContent?: (close: () => void) => ReactNode;
  /** Fired when user commits a new string value in the built-in modal editor. */
  onCommit?: (nextValue: string) => void;
  /** Disables opening the sub-dialog. */
  disabled?: boolean;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('ellipsis-sub-dialog-cell');

function EllipsisSubDialogCellInner({
  propertyName,
  value,
  editorKind = 'path',
  renderDialogContent,
  onCommit,
  disabled = false,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: EllipsisSubDialogCellProps) {
  const override = useComponentOverride('EllipsisSubDialogCell');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);

  const openModal = () => {
    if (disabled) return;
    setDraft(value);
    setOpen(true);
  };

  const commit = () => {
    onCommit?.(draft);
    setOpen(false);
  };

  const merged = mergeProps({
    themeTarget: themeProps('EllipsisSubDialogCell', { editorKind, open, disabled }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-xl px-3 py-2 flex items-center justify-between gap-3`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <span className="text-xs font-medium shrink-0" style={STYLE_TEXT_PRIMARY}>
        {propertyName}
      </span>
      <div className="flex items-center gap-1.5 min-w-0 flex-1 justify-end">
        <span className="text-xs font-mono truncate" style={STYLE_TEXT_SECONDARY}>
          {value}
        </span>
        <button
          type="button"
          disabled={disabled}
          aria-label={`Edit ${propertyName}`}
          onClick={openModal}
          className="prism-btn-secondary prism-focus-prismatic rounded-lg px-2 py-0.5 text-xs font-mono font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
        >
          …
        </button>
      </div>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${propertyName} editor`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(15, 23, 42, 0.42)' }}
        >
          <div className="prism-slab rounded-2xl p-4 w-full max-w-sm space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
                {propertyName} ({editorKind})
              </h4>
              <button
                type="button"
                aria-label="Close editor"
                onClick={() => setOpen(false)}
                className="prism-btn-secondary prism-focus-prismatic rounded-full px-2 py-0.5 text-xs cursor-pointer"
              >
                Close
              </button>
            </div>

            {renderDialogContent ? (
              renderDialogContent(() => setOpen(false))
            ) : (
              <>
                <input
                  type="text"
                  aria-label={`${propertyName} value`}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (!e.nativeEvent.isComposing && e.key === 'Enter') {
                      e.preventDefault();
                      commit();
                    }
                  }}
                  className="prism-well w-full rounded-xl px-3 py-2 text-xs font-mono"
                  style={STYLE_TEXT_PRIMARY}
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="prism-btn-secondary prism-focus-prismatic rounded-full px-3 py-1 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={commit}
                    className="prism-btn-primary prism-focus-prismatic rounded-full px-3.5 py-1 text-xs cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export const EllipsisSubDialogCell = /*#__PURE__*/ memoWithDisplayName(
  EllipsisSubDialogCellInner,
  'EllipsisSubDialogCell'
);
