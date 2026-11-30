'use client';

import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, BookmarkPlus, Copy, Settings, Trash2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SectionHeightPreset = 'S' | 'M' | 'L';

export interface SectionWrapperActionBarProps extends BaseProps<HTMLDivElement> {
  /** Human-readable section title shown in the frame header. */
  sectionTitle?: string;
  /** Controlled height preset (`S`, `M`, `L`). */
  sectionHeight?: SectionHeightPreset;
  /** Initial height preset when uncontrolled. */
  defaultSectionHeight?: SectionHeightPreset;
  /** Fired when section height preset changes. */
  onSectionHeightChange?: (height: SectionHeightPreset) => void;
  /** Disables Move Up button when section is first. */
  canMoveUp?: boolean;
  /** Disables Move Down button when section is last. */
  canMoveDown?: boolean;
  /** Fired when Move Up is clicked. */
  onMoveUp?: () => void;
  /** Fired when Move Down is clicked. */
  onMoveDown?: () => void;
  /** Fired when Duplicate is clicked. */
  onDuplicate?: () => void;
  /** Fired when Save Reusable is clicked. */
  onSaveReusable?: () => void;
  /** Fired when Section Settings is clicked. */
  onOpenSettings?: () => void;
  /** Fired when Delete Section is clicked. */
  onDelete?: () => void;
  /** Optional section content rendered inside the frame. */
  children?: ReactNode;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('section-wrapper-action-bar');
const HEIGHT_PRESETS: ReadonlyArray<SectionHeightPreset> = /*#__PURE__*/ Object.freeze(['S', 'M', 'L']);
const HEIGHT_CLASS_MAP: Record<SectionHeightPreset, string> = {
  S: 'min-h-[88px]',
  M: 'min-h-[140px]',
  L: 'min-h-[200px]',
};

function SectionWrapperActionBarInner({
  sectionTitle = 'Hero Banner Section',
  sectionHeight: controlledHeight,
  defaultSectionHeight = 'M',
  onSectionHeightChange,
  canMoveUp = true,
  canMoveDown = true,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onSaveReusable,
  onOpenSettings,
  onDelete,
  children,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SectionWrapperActionBarProps) {
  const override = useComponentOverride('SectionWrapperActionBar');
  const [internalHeight, setInternalHeight] = useState<SectionHeightPreset>(defaultSectionHeight);
  const activeHeight = controlledHeight ?? internalHeight;

  const handleHeightChange = (next: SectionHeightPreset) => {
    if (controlledHeight === undefined) setInternalHeight(next);
    onSectionHeightChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('SectionWrapperActionBar', { sectionHeight: activeHeight }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label={`Section wrapper: ${sectionTitle}`} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
            {sectionTitle}
          </span>
          <span className="prism-well px-2 py-0.5 rounded-full text-[10px] font-mono" style={STYLE_TEXT_SECONDARY}>
            Height: {activeHeight}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1" role="toolbar" aria-label="Section actions">
          <div role="group" aria-label="Section height" className="prism-well p-0.5 rounded-full inline-flex items-center gap-0.5 mr-1">
            {HEIGHT_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                aria-pressed={activeHeight === preset}
                onClick={() => handleHeightChange(preset)}
                className={cx(
                  'prism-focus-ring px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold cursor-pointer',
                  activeHeight === preset ? 'prism-btn-primary' : 'prism-btn-secondary'
                )}
              >
                {preset}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={!canMoveUp}
            aria-label="Move section up"
            onClick={onMoveUp}
            className="prism-btn-secondary prism-focus-ring p-1.5 rounded-lg cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <ArrowUp aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={!canMoveDown}
            aria-label="Move section down"
            onClick={onMoveDown}
            className="prism-btn-secondary prism-focus-ring p-1.5 rounded-lg cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <ArrowDown aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Duplicate section"
            onClick={onDuplicate}
            className="prism-btn-secondary prism-focus-ring p-1.5 rounded-lg cursor-pointer"
          >
            <Copy aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Save reusable section"
            onClick={onSaveReusable}
            className="prism-btn-secondary prism-focus-ring p-1.5 rounded-lg cursor-pointer"
          >
            <BookmarkPlus aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Section settings"
            onClick={onOpenSettings}
            className="prism-btn-secondary prism-focus-ring p-1.5 rounded-lg cursor-pointer"
          >
            <Settings aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
          {onDelete ? (
            <button
              type="button"
              aria-label="Delete section"
              onClick={onDelete}
              className="prism-btn-secondary prism-focus-ring p-1.5 rounded-lg cursor-pointer"
            >
              <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <div
        data-testid="section-wrapper-body"
        className={cx(
          'prism-well rounded-xl p-4 flex items-center justify-center border border-dashed',
          HEIGHT_CLASS_MAP[activeHeight]
        )}
      >
        {children ?? (
          <span className="text-xs" style={STYLE_TEXT_SECONDARY}>
            Drop blocks into {sectionTitle}
          </span>
        )}
      </div>
    </div>
  );
}

export const SectionWrapperActionBar = /*#__PURE__*/ memoWithDisplayName(
  SectionWrapperActionBarInner,
  'SectionWrapperActionBar'
);
