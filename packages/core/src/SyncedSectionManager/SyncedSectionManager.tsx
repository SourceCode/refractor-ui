'use client';

import { useState } from 'react';
import { CopyPlus, Globe, Unlink } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_PRIMARY_MAIN, STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface SyncedSectionItem {
  id: string;
  name: string;
  category: string;
  usageCount: number;
  synced: boolean;
}

export interface SyncedSectionManagerProps extends BaseProps<HTMLDivElement> {
  /** Library of reusable global sections. */
  sections?: ReadonlyArray<SyncedSectionItem>;
  /** Fired when toggling synced global edits vs unlinked local copy. */
  onToggleSync?: (sectionId: string, nextSynced: boolean) => void;
  /** Fired when inserting an instance of a saved section. */
  onInsertInstance?: (section: SyncedSectionItem) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('synced-section-manager');
const DEFAULT_SECTIONS: ReadonlyArray<SyncedSectionItem> = /*#__PURE__*/ Object.freeze([
  { id: 'global-nav', name: 'Primary Glass Header', category: 'Navigation', usageCount: 14, synced: true },
  { id: 'global-cta', name: 'Enterprise CTA Banner', category: 'Conversion', usageCount: 6, synced: true },
  { id: 'local-faq', name: 'Billing FAQ Accordion', category: 'Support', usageCount: 2, synced: false },
]);

function SyncedSectionManagerInner({
  sections = DEFAULT_SECTIONS,
  onToggleSync,
  onInsertInstance,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SyncedSectionManagerProps) {
  const override = useComponentOverride('SyncedSectionManager');
  const [syncOverrides, setSyncOverrides] = useState<ReadonlyMap<string, boolean>>(() => new Map());

  const toggleSync = (section: SyncedSectionItem) => {
    const current = syncOverrides.get(section.id) ?? section.synced;
    const next = !current;
    setSyncOverrides((prev) => {
      const updated = new Map(prev);
      updated.set(section.id, next);
      return updated;
    });
    onToggleSync?.(section.id, next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('SyncedSectionManager', { count: sections.length }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Synced Section Manager" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Globe aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_PRIMARY_MAIN} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Synced Global Sections
          </span>
        </div>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {sections.length} saved
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {sections.map((section) => {
          const isSynced = syncOverrides.get(section.id) ?? section.synced;

          return (
            <div
              key={section.id}
              className="prism-well rounded-xl p-3 flex flex-wrap items-center justify-between gap-2.5"
            >
              <div className="flex flex-col gap-0.5 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
                    {section.name}
                  </span>
                  <span className="prism-crystal px-2 py-0.5 rounded-full text-[10px] font-mono tabular-nums" style={STYLE_TEXT_SECONDARY}>
                    {section.usageCount} {section.usageCount === 1 ? 'page' : 'pages'}
                  </span>
                </div>
                <span className="text-[11px]" style={STYLE_TEXT_SECONDARY}>
                  {section.category} · {isSynced ? 'Synced globally across instances' : 'Unlinked local copy'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  role="switch"
                  aria-checked={isSynced}
                  aria-label={`Sync ${section.name}`}
                  onClick={() => toggleSync(section)}
                  className={cx(
                    'prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer',
                    isSynced ? 'prism-btn-primary' : 'prism-btn-secondary'
                  )}
                >
                  {isSynced ? <Globe aria-hidden="true" className="w-3 h-3" /> : <Unlink aria-hidden="true" className="w-3 h-3" />}
                  <span>{isSynced ? 'Synced' : 'Local Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onInsertInstance?.(section)}
                  className="prism-btn-secondary prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                >
                  <CopyPlus aria-hidden="true" className="w-3 h-3" />
                  <span>Insert</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const SyncedSectionManager = /*#__PURE__*/ memoWithDisplayName(
  SyncedSectionManagerInner,
  'SyncedSectionManager'
);
