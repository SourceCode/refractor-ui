'use client';

import { useState } from 'react';
import { Folder, Image, Search } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface MediaAssetItem {
  id: string;
  filename: string;
  folder: string;
  altText: string;
  usageCount: number;
  dimensions: string;
}

type MediaDrawerBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface MediaAssetLibraryDrawerProps extends MediaDrawerBaseProps {
  /** Media library items. */
  assets?: ReadonlyArray<MediaAssetItem>;
  /** Fired when an asset is selected for insertion. */
  onSelectAsset?: (asset: MediaAssetItem) => void;
  /** Fired when inline alt text is updated for an asset. */
  onUpdateAltText?: (assetId: string, altText: string) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('media-asset-library-drawer');
const DEFAULT_ASSETS: ReadonlyArray<MediaAssetItem> = /*#__PURE__*/ Object.freeze([
  { id: 'img-1', filename: 'hero-prism.webp', folder: 'Hero', altText: 'Refracted glass prism hero banner', usageCount: 4, dimensions: '1920x1080' },
  { id: 'img-2', filename: 'studio-team.webp', folder: 'Team', altText: 'Product design team collaborating in studio', usageCount: 2, dimensions: '1600x1066' },
  { id: 'img-3', filename: 'icon-caustic.svg', folder: 'Icons', altText: '', usageCount: 7, dimensions: '256x256' },
]);

function MediaAssetLibraryDrawerInner({
  assets = DEFAULT_ASSETS,
  onSelectAsset,
  onUpdateAltText,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: MediaAssetLibraryDrawerProps) {
  const override = useComponentOverride('MediaAssetLibraryDrawer');
  const [query, setQuery] = useState<string>('');
  const [activeFolder, setActiveFolder] = useState<string>('All');
  const [altEdits, setAltEdits] = useState<ReadonlyMap<string, string>>(() => new Map());

  const folders = ['All', ...Array.from(new Set(assets.map((a) => a.folder)))];
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = assets.filter((asset) => {
    const folderMatch = activeFolder === 'All' || asset.folder === activeFolder;
    const currentAlt = altEdits.get(asset.id) ?? asset.altText;
    const queryMatch =
      !normalizedQuery ||
      asset.filename.toLowerCase().includes(normalizedQuery) ||
      currentAlt.toLowerCase().includes(normalizedQuery);
    return folderMatch && queryMatch;
  });

  const handleAltChange = (assetId: string, nextAlt: string) => {
    setAltEdits((prev) => {
      const next = new Map(prev);
      next.set(assetId, nextAlt);
      return next;
    });
    onUpdateAltText?.(assetId, nextAlt);
  };

  const merged = mergeProps({
    themeTarget: themeProps('MediaAssetLibraryDrawer', { folder: activeFolder }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Media Asset Library Drawer" {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Image aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Media Asset Library
          </span>
        </div>

        <div className="relative flex items-center w-full sm:w-56">
          <Search aria-hidden="true" className="w-3.5 h-3.5 absolute left-2.5 pointer-events-none" style={STYLE_TEXT_SECONDARY} />
          <input
            type="search"
            aria-label="Search media assets"
            placeholder="Search filename or alt..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="prism-input prism-focus-ring w-full pl-8 pr-3 py-1 rounded-full text-xs"
            style={STYLE_TEXT_PRIMARY}
          />
        </div>
      </div>

      <div role="tablist" aria-label="Asset folders" className="flex flex-wrap gap-1.5">
        {folders.map((folder) => (
          <button
            key={folder}
            type="button"
            role="tab"
            aria-selected={activeFolder === folder}
            onClick={() => setActiveFolder(folder)}
            className={cx(
              'prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer',
              activeFolder === folder ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
            )}
          >
            <Folder aria-hidden="true" className="w-3 h-3" />
            <span>{folder}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((asset) => {
          const currentAlt = altEdits.get(asset.id) ?? asset.altText;
          return (
            <div key={asset.id} className="prism-well rounded-xl p-3 flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xs font-semibold font-mono truncate" style={STYLE_TEXT_PRIMARY}>
                    {asset.filename}
                  </span>
                  <span className="prism-crystal px-2 py-0.5 rounded-full text-[10px] font-mono tabular-nums" style={STYLE_TEXT_SECONDARY}>
                    {asset.usageCount} uses
                  </span>
                  <span className="text-[10px] font-mono" style={STYLE_TEXT_SECONDARY}>
                    {asset.dimensions}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectAsset?.({ ...asset, altText: currentAlt })}
                  className="prism-btn-primary prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer"
                >
                  Use Asset
                </button>
              </div>

              <input
                type="text"
                aria-label={`Alt text for ${asset.filename}`}
                placeholder="Add descriptive alt text..."
                value={currentAlt}
                onChange={(e) => handleAltChange(asset.id, e.target.value)}
                className="prism-input prism-focus-ring w-full px-2.5 py-1 rounded-lg text-xs"
                style={STYLE_TEXT_PRIMARY}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const MediaAssetLibraryDrawer = /*#__PURE__*/ memoWithDisplayName(
  MediaAssetLibraryDrawerInner,
  'MediaAssetLibraryDrawer'
);
