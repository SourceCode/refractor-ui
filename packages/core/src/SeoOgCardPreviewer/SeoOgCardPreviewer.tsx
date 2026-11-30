'use client';

import { useState } from 'react';
import { Globe, Share2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import {
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface SeoOgMetadata {
  title: string;
  description: string;
  slug: string;
  domain: string;
}

type SeoOgBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface SeoOgCardPreviewerProps extends SeoOgBaseProps {
  /** Controlled SEO & Open Graph metadata. */
  value?: SeoOgMetadata;
  /** Initial metadata when uncontrolled. */
  defaultValue?: SeoOgMetadata;
  /** Fired when meta title, description, or slug changes. */
  onChange?: (next: SeoOgMetadata) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('seo-og-card-previewer');
const TITLE_LIMIT = 60;
const DESC_LIMIT = 160;

const DEFAULT_META: SeoOgMetadata = {
  title: 'Refractor Optical Glass UI Kit — Modern React 19 Components',
  description: 'Build luminous, accessible web applications with zero-runtime CSS cascade themes and optical glass surfaces.',
  slug: '/optical-glass-ui',
  domain: 'refractor.design',
};

function SeoOgCardPreviewerInner({
  value: controlledValue,
  defaultValue = DEFAULT_META,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SeoOgCardPreviewerProps) {
  const override = useComponentOverride('SeoOgCardPreviewer');
  const [internalValue, setInternalValue] = useState<SeoOgMetadata>(defaultValue);

  const meta = controlledValue ?? internalValue;
  const titleOver = meta.title.length > TITLE_LIMIT;
  const descOver = meta.description.length > DESC_LIMIT;

  const update = (patch: Partial<SeoOgMetadata>) => {
    const next: SeoOgMetadata = { ...meta, ...patch };
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('SeoOgCardPreviewer', { titleOver, descOver }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  const normalizedSlug = meta.slug.startsWith('/') ? meta.slug : `/${meta.slug}`;

  return (
    <div ref={ref} role="region" aria-label="SEO and Open Graph Card Previewer" {...rest} {...merged}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* Metadata Inputs & Character Meters */}
        <div className="flex flex-col gap-2.5">
          <label className="flex flex-col gap-1 text-xs">
            <span className="flex items-center justify-between">
              <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>Meta Title</span>
              <span className="font-mono text-[11px]" style={titleOver ? STYLE_WARNING_MAIN : STYLE_SUCCESS_MAIN}>
                {meta.title.length}/{TITLE_LIMIT}
              </span>
            </span>
            <input
              type="text"
              aria-label="Meta title"
              value={meta.title}
              onChange={(e) => update({ title: e.target.value })}
              className="prism-input prism-focus-ring px-2.5 py-1.5 rounded-lg text-xs"
              style={STYLE_TEXT_PRIMARY}
            />
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="flex items-center justify-between">
              <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>Meta Description</span>
              <span className="font-mono text-[11px]" style={descOver ? STYLE_WARNING_MAIN : STYLE_SUCCESS_MAIN}>
                {meta.description.length}/{DESC_LIMIT}
              </span>
            </span>
            <textarea
              rows={3}
              aria-label="Meta description"
              value={meta.description}
              onChange={(e) => update({ description: e.target.value })}
              className="prism-input prism-focus-ring px-2.5 py-1.5 rounded-lg text-xs resize-none"
              style={STYLE_TEXT_PRIMARY}
            />
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>URL Slug</span>
            <input
              type="text"
              aria-label="URL slug"
              value={meta.slug}
              onChange={(e) => update({ slug: e.target.value })}
              className="prism-input prism-focus-ring px-2.5 py-1.5 rounded-lg text-xs font-mono"
              style={STYLE_TEXT_PRIMARY}
            />
          </label>
        </div>

        {/* Live Search Snippet & OG Social Card */}
        <div className="flex flex-col gap-2.5">
          <div className="prism-well rounded-xl p-3 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-[11px]" style={STYLE_TEXT_SECONDARY}>
              <Globe aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate font-mono">
                https://{meta.domain}
                {normalizedSlug}
              </span>
            </div>
            <p className="text-sm font-semibold leading-snug line-clamp-1" style={STYLE_PRIMARY_MAIN}>
              {meta.title || 'Untitled Page'}
            </p>
            <p className="text-xs leading-relaxed line-clamp-2" style={STYLE_TEXT_SECONDARY}>
              {meta.description || 'Add a compelling meta description for search engines.'}
            </p>
          </div>

          <div className="prism-crystal rounded-xl p-3 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
              <span className="inline-flex items-center gap-1">
                <Share2 aria-hidden="true" className="w-3 h-3" />
                Open Graph Social Card
              </span>
              <span>{meta.domain}</span>
            </div>
            <p className="text-xs font-bold leading-snug line-clamp-1" style={STYLE_TEXT_PRIMARY}>
              {meta.title || 'Untitled Social Share'}
            </p>
            <p className="text-[11px] leading-snug line-clamp-2" style={STYLE_TEXT_SECONDARY}>
              {meta.description || 'Social preview description appears here.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export const SeoOgCardPreviewer = /*#__PURE__*/ memoWithDisplayName(
  SeoOgCardPreviewerInner,
  'SeoOgCardPreviewer'
);
