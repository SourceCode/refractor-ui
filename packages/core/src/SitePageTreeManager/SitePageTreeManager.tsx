'use client';

import { useState } from 'react';
import { FileText, Folder, Home, Plus, Settings } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_PRIMARY_MAIN, STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SitePageBucket = 'main-nav' | 'folder' | 'unlinked';

export interface SitePageItem {
  id: string;
  title: string;
  slug: string;
  bucket: SitePageBucket;
  isDraft?: boolean;
  children?: ReadonlyArray<SitePageItem>;
}

type SitePageTreeBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface SitePageTreeManagerProps extends SitePageTreeBaseProps {
  /** Site pages organized across Main Navigation, dropdown folders, and unlinked/draft pages. */
  pages?: ReadonlyArray<SitePageItem>;
  /** Controlled active page ID. */
  activePageId?: string;
  /** Controlled homepage ID. */
  homepageId?: string;
  /** Fired when a page is selected for editing. */
  onSelectPage?: (pageId: string) => void;
  /** Fired when a page is assigned as the homepage. */
  onSetHomepage?: (pageId: string) => void;
  /** Fired when page settings gear is clicked. */
  onOpenPageSettings?: (page: SitePageItem) => void;
  /** Fired when `+ Page` is clicked in a bucket. */
  onAddPage?: (bucket: SitePageBucket) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('site-page-tree-manager');
const DEFAULT_PAGES: ReadonlyArray<SitePageItem> = /*#__PURE__*/ Object.freeze([
  { id: 'home', title: 'Home', slug: '/', bucket: 'main-nav' },
  {
    id: 'solutions-folder',
    title: 'Solutions',
    slug: '/solutions',
    bucket: 'folder',
    children: [
      { id: 'sol-design', title: 'Design Systems', slug: '/solutions/design-systems', bucket: 'main-nav' },
      { id: 'sol-commerce', title: 'Commerce', slug: '/solutions/commerce', bucket: 'main-nav' },
    ],
  },
  { id: 'pricing', title: 'Pricing', slug: '/pricing', bucket: 'main-nav' },
  { id: 'landing-draft', title: 'Q4 Launch Promo', slug: '/promo-q4', bucket: 'unlinked', isDraft: true },
]);

function SitePageTreeManagerInner({
  pages = DEFAULT_PAGES,
  activePageId: controlledActive,
  homepageId: controlledHome,
  onSelectPage,
  onSetHomepage,
  onOpenPageSettings,
  onAddPage,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SitePageTreeManagerProps) {
  const override = useComponentOverride('SitePageTreeManager');
  const [internalActive, setInternalActive] = useState<string>(pages[0]?.id ?? '');
  const [internalHome, setInternalHome] = useState<string>(pages[0]?.id ?? '');

  const activeId = controlledActive ?? internalActive;
  const homeId = controlledHome ?? internalHome;

  const mainNav = pages.filter((p) => p.bucket === 'main-nav' || p.bucket === 'folder');
  const unlinked = pages.filter((p) => p.bucket === 'unlinked');

  const selectPage = (id: string) => {
    if (controlledActive === undefined) setInternalActive(id);
    onSelectPage?.(id);
  };

  const assignHome = (id: string) => {
    if (controlledHome === undefined) setInternalHome(id);
    onSetHomepage?.(id);
  };

  const merged = mergeProps({
    themeTarget: themeProps('SitePageTreeManager', { homepageId: homeId }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  const renderPageRow = (page: SitePageItem, nested = false) => {
    const isSelected = activeId === page.id;
    const isHome = homeId === page.id;
    const isFolder = page.bucket === 'folder';

    return (
      <div key={page.id} className={cx('flex flex-col gap-1', nested ? 'pl-4' : '')}>
        <div
          className={cx(
            'prism-well rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-2',
            isSelected ? 'ring-1 ring-[var(--prism-primary-main)]' : ''
          )}
        >
          <button
            type="button"
            onClick={() => selectPage(page.id)}
            className="prism-focus-ring flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer"
          >
            {isFolder ? (
              <Folder aria-hidden="true" className="w-3.5 h-3.5 shrink-0" style={STYLE_TEXT_SECONDARY} />
            ) : isHome ? (
              <Home aria-hidden="true" className="w-3.5 h-3.5 shrink-0" style={STYLE_PRIMARY_MAIN} />
            ) : (
              <FileText aria-hidden="true" className="w-3.5 h-3.5 shrink-0" style={STYLE_TEXT_SECONDARY} />
            )}
            <span className="text-xs font-medium truncate" style={STYLE_TEXT_PRIMARY}>
              {page.title}
            </span>
            {page.isDraft ? (
              <span className="prism-crystal px-1.5 py-0.5 rounded text-[10px] font-mono" style={STYLE_TEXT_SECONDARY}>
                Draft
              </span>
            ) : null}
          </button>

          <div className="flex items-center gap-1 shrink-0">
            {!isFolder ? (
              <button
                type="button"
                aria-label={`Set ${page.title} as homepage`}
                aria-pressed={isHome}
                onClick={() => assignHome(page.id)}
                className={cx(
                  'prism-focus-ring p-1 rounded cursor-pointer',
                  isHome ? 'prism-btn-primary' : 'prism-btn-secondary'
                )}
              >
                <Home aria-hidden="true" className="w-3 h-3" />
              </button>
            ) : null}
            <button
              type="button"
              aria-label={`Settings for ${page.title}`}
              onClick={() => onOpenPageSettings?.(page)}
              className="prism-btn-secondary prism-focus-ring p-1 rounded cursor-pointer"
            >
              <Settings aria-hidden="true" className="w-3 h-3" />
            </button>
          </div>
        </div>
        {page.children?.map((child) => renderPageRow(child, true))}
      </div>
    );
  };

  return (
    <div ref={ref} role="region" aria-label="Site Page Tree Manager" {...rest} {...merged}>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Main Navigation
          </span>
          <button
            type="button"
            aria-label="Add main navigation page"
            onClick={() => onAddPage?.('main-nav')}
            className="prism-btn-secondary prism-focus-ring px-2 py-0.5 rounded-full text-[11px] inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus aria-hidden="true" className="w-3 h-3" />
            <span>Page</span>
          </button>
        </div>
        <div className="flex flex-col gap-1">{mainNav.map((page) => renderPageRow(page))}</div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Not Linked & Drafts
          </span>
          <button
            type="button"
            aria-label="Add unlinked page"
            onClick={() => onAddPage?.('unlinked')}
            className="prism-btn-secondary prism-focus-ring px-2 py-0.5 rounded-full text-[11px] inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus aria-hidden="true" className="w-3 h-3" />
            <span>Draft</span>
          </button>
        </div>
        <div className="flex flex-col gap-1">{unlinked.map((page) => renderPageRow(page))}</div>
      </div>
    </div>
  );
}

export const SitePageTreeManager = /*#__PURE__*/ memoWithDisplayName(
  SitePageTreeManagerInner,
  'SitePageTreeManager'
);
