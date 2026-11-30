'use client';

import { useState } from 'react';
import { LayoutTemplate, Plus } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type SectionTemplateCategory =
  | 'All'
  | 'Hero'
  | 'Feature Grid'
  | 'Testimonials'
  | 'Pricing'
  | 'Newsletter'
  | 'Contact'
  | 'FAQ';

export interface SectionTemplateItem {
  id: string;
  title: string;
  category: Exclude<SectionTemplateCategory, 'All'>;
  description: string;
  columns: number;
}

type SectionCatalogBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface SectionTemplateCatalogProps extends SectionCatalogBaseProps {
  /** Available ready-made section templates. */
  templates?: ReadonlyArray<SectionTemplateItem>;
  /** Fired when a template card is chosen to insert. */
  onSelectTemplate?: (template: SectionTemplateItem) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('section-template-catalog');
const CATEGORIES: ReadonlyArray<SectionTemplateCategory> = /*#__PURE__*/ Object.freeze([
  'All',
  'Hero',
  'Feature Grid',
  'Testimonials',
  'Pricing',
  'Newsletter',
  'Contact',
  'FAQ',
]);

const DEFAULT_TEMPLATES: ReadonlyArray<SectionTemplateItem> = /*#__PURE__*/ Object.freeze([
  { id: 'hero-split', title: 'Split Media Hero', category: 'Hero', description: 'Headline, subcopy, CTA buttons, and right-aligned showcase frame.', columns: 2 },
  { id: 'feat-3col', title: '3-Column Capability Grid', category: 'Feature Grid', description: 'Balanced icon cards with concise summaries and learn-more links.', columns: 3 },
  { id: 'test-quotes', title: 'Customer Quote Strip', category: 'Testimonials', description: 'Social proof cards with avatars, roles, and star ratings.', columns: 3 },
  { id: 'price-tiers', title: '3-Tier SaaS Pricing', category: 'Pricing', description: 'Starter, Pro, and Enterprise cards with highlighted recommended tier.', columns: 3 },
  { id: 'news-inline', title: 'Inline Newsletter Capture', category: 'Newsletter', description: 'Single-row email signup band with privacy note.', columns: 1 },
  { id: 'contact-form', title: 'Contact Form + Map', category: 'Contact', description: 'Two-column inquiry form alongside office hours and location.', columns: 2 },
  { id: 'faq-accordion', title: 'Expandable FAQ List', category: 'FAQ', description: 'Structured Q&A accordion with category quick-links.', columns: 1 },
]);

function SectionTemplateCatalogInner({
  templates = DEFAULT_TEMPLATES,
  onSelectTemplate,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SectionTemplateCatalogProps) {
  const override = useComponentOverride('SectionTemplateCatalog');
  const [activeCategory, setActiveCategory] = useState<SectionTemplateCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? templates
      : templates.filter((item) => item.category === activeCategory);

  const merged = mergeProps({
    themeTarget: themeProps('SectionTemplateCatalog', { category: activeCategory }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Section Template Catalog" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <LayoutTemplate aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Section Template Catalog
          </span>
        </div>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {filtered.length} templates
        </span>
      </div>

      <div role="tablist" aria-label="Section categories" className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={cx(
              'prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer',
              activeCategory === category ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {filtered.map((tpl) => (
          <div key={tpl.id} className="prism-well rounded-xl p-3 flex flex-col justify-between gap-2.5">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
                  {tpl.title}
                </span>
                <span className="prism-crystal px-1.5 py-0.5 rounded text-[10px] font-mono shrink-0" style={STYLE_TEXT_SECONDARY}>
                  {tpl.category}
                </span>
              </div>
              <p className="text-[11px] leading-snug" style={STYLE_TEXT_SECONDARY}>
                {tpl.description}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[10px] font-mono" style={STYLE_TEXT_SECONDARY}>
                {tpl.columns} {tpl.columns === 1 ? 'column' : 'columns'}
              </span>
              <button
                type="button"
                onClick={() => onSelectTemplate?.(tpl)}
                className="prism-btn-primary prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus aria-hidden="true" className="w-3 h-3" />
                <span>Insert</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const SectionTemplateCatalog = /*#__PURE__*/ memoWithDisplayName(
  SectionTemplateCatalogInner,
  'SectionTemplateCatalog'
);
