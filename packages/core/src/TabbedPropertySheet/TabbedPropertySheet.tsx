'use client';

import { useState, type ReactNode } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface PropertySheetPage {
  readonly id: string;
  readonly label: string;
  readonly content: ReactNode;
  readonly disabled?: boolean;
}

export interface TabbedPropertySheetProps extends BaseProps<HTMLDivElement> {
  /** Dialog title shown in the optical header bar. */
  title?: string;
  /** Ordered list of property pages rendered as top tabs. */
  pages: ReadonlyArray<PropertySheetPage>;
  /** Controlled active page id. */
  activePageId?: string;
  /** Callback invoked when the user switches tabs. */
  onActivePageChange?: (pageId: string) => void;
  /** Allows multi-row stacked tabs when many pages are present. */
  stackedTabs?: boolean;
  /** Enables the Apply button when unapplied edits exist (default: false). */
  dirty?: boolean;
  /** Renders the optional Help button in the bottom action bar. */
  showHelp?: boolean;
  /** Invoked when OK is clicked. */
  onOk?: () => void;
  /** Invoked when Cancel is clicked. */
  onCancel?: () => void;
  /** Invoked when Apply is clicked. */
  onApply?: () => void;
  /** Invoked when Help is clicked. */
  onHelp?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('tabbed-property-sheet');
const HEADER_CLASS = /*#__PURE__*/ stableClassName('tabbed-property-sheet', 'header');
const TABS_CLASS = /*#__PURE__*/ stableClassName('tabbed-property-sheet', 'tabs');
const BODY_CLASS = /*#__PURE__*/ stableClassName('tabbed-property-sheet', 'body');
const FOOTER_CLASS = /*#__PURE__*/ stableClassName('tabbed-property-sheet', 'footer');

function TabbedPropertySheetInner({
  title = 'Properties',
  pages,
  activePageId,
  onActivePageChange,
  stackedTabs = false,
  dirty = false,
  showHelp = false,
  onOk,
  onCancel,
  onApply,
  onHelp,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: TabbedPropertySheetProps) {
  const override = useComponentOverride('TabbedPropertySheet');
  const [internalPageId, setInternalPageId] = useState<string>(pages[0]?.id ?? '');
  const currentId = activePageId ?? internalPageId;
  const activePage = pages.find((p) => p.id === currentId) ?? pages[0];

  const selectPage = (id: string) => {
    if (activePageId === undefined) setInternalPageId(id);
    onActivePageChange?.(id);
  };

  const merged = mergeProps({
    themeTarget: themeProps('TabbedPropertySheet', { stackedTabs, dirty }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden flex flex-col`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="dialog" aria-label={title} {...rest} {...merged}>
      <div
        className={`${HEADER_CLASS} px-4 py-2.5 border-b flex items-center justify-between gap-2`}
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
          {title}
        </h3>
        {dirty ? (
          <span className="text-[11px] font-medium" style={STYLE_TEXT_SECONDARY}>
            Modified
          </span>
        ) : null}
      </div>

      <div
        role="tablist"
        aria-label={`${title} pages`}
        className={`${TABS_CLASS} px-3 pt-2.5 flex gap-1 border-b ${
          stackedTabs ? 'flex-wrap' : 'overflow-x-auto'
        }`}
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        {pages.map((page) => {
          const isSelected = activePage?.id === page.id;
          return (
            <button
              key={page.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              disabled={page.disabled}
              onClick={() => selectPage(page.id)}
              className={`prism-focus-prismatic px-3 py-1.5 text-xs font-medium rounded-t-xl border-b-2 whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                isSelected ? 'prism-crystal' : 'opacity-75 hover:opacity-100'
              }`}
              style={{
                borderBottomColor: isSelected ? 'var(--prism-primary)' : 'transparent',
                ...STYLE_TEXT_PRIMARY,
              }}
            >
              {page.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className={`${BODY_CLASS} p-4 min-h-[140px] flex-1`}>
        {activePage ? activePage.content : null}
      </div>

      <div
        className={`${FOOTER_CLASS} px-4 py-2.5 border-t flex flex-wrap items-center justify-end gap-2`}
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <button
          type="button"
          onClick={onOk}
          className="prism-btn-primary prism-focus-prismatic rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer"
        >
          OK
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="prism-btn-secondary prism-focus-prismatic rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={!dirty}
          onClick={onApply}
          className="prism-btn-secondary prism-focus-prismatic rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
        >
          Apply
        </button>
        {showHelp ? (
          <button
            type="button"
            onClick={onHelp}
            className="prism-btn-secondary prism-focus-prismatic rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer"
          >
            Help
          </button>
        ) : null}
      </div>
    </div>
  );
}

export const TabbedPropertySheet = /*#__PURE__*/ memoWithDisplayName(
  TabbedPropertySheetInner,
  'TabbedPropertySheet'
);
