'use client';

import { useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  BringToFront,
  Copy,
  Maximize2,
  Minimize2,
  SendToBack,
  Trash2,
} from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_BG_DIVIDER, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type BlockTextAlign = 'left' | 'center' | 'right';
export type BlockSizingMode = 'fit' | 'fill';

export interface FloatingBlockToolbarProps extends BaseProps<HTMLDivElement> {
  /** Label of the currently selected block. */
  blockLabel?: string;
  /** Controlled text alignment (`left`, `center`, `right`). */
  align?: BlockTextAlign;
  /** Initial alignment when uncontrolled. */
  defaultAlign?: BlockTextAlign;
  /** Fired when alignment changes. */
  onAlignChange?: (align: BlockTextAlign) => void;
  /** Controlled sizing mode (`fit` vs `fill`). */
  sizing?: BlockSizingMode;
  /** Initial sizing mode when uncontrolled. */
  defaultSizing?: BlockSizingMode;
  /** Fired when Fit/Fill mode changes. */
  onSizingChange?: (sizing: BlockSizingMode) => void;
  /** Fired when Bring Forward is clicked. */
  onBringForward?: () => void;
  /** Fired when Send Backward is clicked. */
  onSendBackward?: () => void;
  /** Fired when Duplicate is clicked. */
  onDuplicate?: () => void;
  /** Fired when Delete is clicked. */
  onDelete?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('floating-block-toolbar');

function FloatingBlockToolbarInner({
  blockLabel = 'Hero Image',
  align: controlledAlign,
  defaultAlign = 'left',
  onAlignChange,
  sizing: controlledSizing,
  defaultSizing = 'fit',
  onSizingChange,
  onBringForward,
  onSendBackward,
  onDuplicate,
  onDelete,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: FloatingBlockToolbarProps) {
  const override = useComponentOverride('FloatingBlockToolbar');
  const [internalAlign, setInternalAlign] = useState<BlockTextAlign>(defaultAlign);
  const [internalSizing, setInternalSizing] = useState<BlockSizingMode>(defaultSizing);

  const activeAlign = controlledAlign ?? internalAlign;
  const activeSizing = controlledSizing ?? internalSizing;

  const setAlign = (next: BlockTextAlign) => {
    if (controlledAlign === undefined) setInternalAlign(next);
    onAlignChange?.(next);
  };

  const setSizing = (next: BlockSizingMode) => {
    if (controlledSizing === undefined) setInternalSizing(next);
    onSizingChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('FloatingBlockToolbar', { align: activeAlign, sizing: activeSizing }),
    baseClassName: `${ROOT_CLASS} prism-crystal rounded-full px-3 py-1.5 inline-flex flex-wrap items-center gap-1.5 shadow-lg max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="toolbar" aria-label={`Block toolbar for ${blockLabel}`} {...rest} {...merged}>
      <span className="text-[11px] font-semibold px-1.5 truncate max-w-[120px]" style={STYLE_TEXT_SECONDARY}>
        {blockLabel}
      </span>

      <span aria-hidden="true" className="w-px h-4 shrink-0" style={STYLE_BG_DIVIDER} />

      <div role="group" aria-label="Text alignment" className="inline-flex items-center gap-0.5">
        <button
          type="button"
          aria-label="Align left"
          aria-pressed={activeAlign === 'left'}
          onClick={() => setAlign('left')}
          className={cx(
            'prism-focus-ring p-1.5 rounded-full cursor-pointer',
            activeAlign === 'left' ? 'prism-btn-primary' : 'prism-btn-secondary'
          )}
        >
          <AlignLeft aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          aria-label="Align center"
          aria-pressed={activeAlign === 'center'}
          onClick={() => setAlign('center')}
          className={cx(
            'prism-focus-ring p-1.5 rounded-full cursor-pointer',
            activeAlign === 'center' ? 'prism-btn-primary' : 'prism-btn-secondary'
          )}
        >
          <AlignCenter aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          aria-label="Align right"
          aria-pressed={activeAlign === 'right'}
          onClick={() => setAlign('right')}
          className={cx(
            'prism-focus-ring p-1.5 rounded-full cursor-pointer',
            activeAlign === 'right' ? 'prism-btn-primary' : 'prism-btn-secondary'
          )}
        >
          <AlignRight aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
      </div>

      <span aria-hidden="true" className="w-px h-4 shrink-0" style={STYLE_BG_DIVIDER} />

      <div role="group" aria-label="Block sizing" className="prism-well p-0.5 rounded-full inline-flex items-center gap-0.5">
        <button
          type="button"
          aria-pressed={activeSizing === 'fit'}
          onClick={() => setSizing('fit')}
          className={cx(
            'prism-focus-ring px-2 py-0.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer',
            activeSizing === 'fit' ? 'prism-btn-primary' : 'prism-btn-secondary'
          )}
        >
          <Minimize2 aria-hidden="true" className="w-3 h-3" />
          <span>Fit</span>
        </button>
        <button
          type="button"
          aria-pressed={activeSizing === 'fill'}
          onClick={() => setSizing('fill')}
          className={cx(
            'prism-focus-ring px-2 py-0.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer',
            activeSizing === 'fill' ? 'prism-btn-primary' : 'prism-btn-secondary'
          )}
        >
          <Maximize2 aria-hidden="true" className="w-3 h-3" />
          <span>Fill</span>
        </button>
      </div>

      <span aria-hidden="true" className="w-px h-4 shrink-0" style={STYLE_BG_DIVIDER} />

      <div role="group" aria-label="Layer and block actions" className="inline-flex items-center gap-0.5">
        <button
          type="button"
          aria-label="Bring forward"
          onClick={onBringForward}
          className="prism-btn-secondary prism-focus-ring p-1.5 rounded-full cursor-pointer"
        >
          <BringToFront aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          aria-label="Send backward"
          onClick={onSendBackward}
          className="prism-btn-secondary prism-focus-ring p-1.5 rounded-full cursor-pointer"
        >
          <SendToBack aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          aria-label="Duplicate block"
          onClick={onDuplicate}
          className="prism-btn-secondary prism-focus-ring p-1.5 rounded-full cursor-pointer"
        >
          <Copy aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          aria-label="Delete block"
          onClick={onDelete}
          className="prism-btn-secondary prism-focus-ring p-1.5 rounded-full cursor-pointer"
        >
          <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export const FloatingBlockToolbar = /*#__PURE__*/ memoWithDisplayName(
  FloatingBlockToolbarInner,
  'FloatingBlockToolbar'
);
