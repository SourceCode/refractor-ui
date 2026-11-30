'use client';

import { useCallback, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Layers, Plus, StickyNote, Tag, X } from 'lucide-react';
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

export type StickyNoteTone = 'primary' | 'secondary' | 'success' | 'warning' | 'info';

export interface CreatedStickyNote {
  id: string;
  text: string;
  tone: StickyNoteTone;
  author: string;
  tags: ReadonlyArray<string>;
}

export interface StickyNoteBulkCreatorProps extends BaseProps<HTMLDivElement> {
  /** Controlled active tone swatch. */
  tone?: StickyNoteTone;
  /** Initial uncontrolled tone (defaults to `'warning'`). */
  defaultTone?: StickyNoteTone;
  /** Fired when tone swatch changes. */
  onToneChange?: (tone: StickyNoteTone) => void;
  /** Initial note body text. */
  defaultText?: string;
  /** Author attribution shown on the sticky note. */
  author?: string;
  /** Initial tags attached to the note. */
  defaultTags?: ReadonlyArray<string>;
  /** Fired when bulk mode converts pasted lines into individual sticky notes. */
  onBulkCreate?: (notes: ReadonlyArray<CreatedStickyNote>) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('sticky-note-bulk-creator');

const TONE_OPTIONS: ReadonlyArray<{ id: StickyNoteTone; label: string; cssVar: string }> = [
  { id: 'warning', label: 'Amber', cssVar: 'var(--prism-warning-main)' },
  { id: 'primary', label: 'Prism', cssVar: 'var(--prism-primary-main)' },
  { id: 'success', label: 'Emerald', cssVar: 'var(--prism-success-main)' },
  { id: 'info', label: 'Sky', cssVar: 'var(--prism-info-main)' },
  { id: 'secondary', label: 'Violet', cssVar: 'var(--prism-secondary-main)' },
];

function getToneCssVar(tone: StickyNoteTone): string {
  const found = TONE_OPTIONS.find((t) => t.id === tone);
  return found ? found.cssVar : 'var(--prism-warning-main)';
}

function StickyNoteBulkCreatorInner({
  tone,
  defaultTone = 'warning',
  onToneChange,
  defaultText = 'Cluster checkout friction insights before Friday demo',
  author = 'Maya Chen',
  defaultTags = ['ux', 'q4'],
  onBulkCreate,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: StickyNoteBulkCreatorProps) {
  const override = useComponentOverride('StickyNoteBulkCreator');
  const [activeTone, setActiveTone] = useControllableState<StickyNoteTone>({
    value: tone,
    defaultValue: defaultTone,
    onChange: onToneChange,
  });
  const [noteText, setNoteText] = useState(defaultText);
  const [tags, setTags] = useState<ReadonlyArray<string>>(defaultTags);
  const [tagDraft, setTagDraft] = useState('');
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkInput, setBulkInput] = useState('');
  const [createdBatch, setCreatedBatch] = useState<ReadonlyArray<CreatedStickyNote>>([]);

  const toneVar = getToneCssVar(activeTone);

  const handleAddTag = useCallback(() => {
    const cleaned = tagDraft.trim().toLowerCase();
    if (!cleaned || tags.includes(cleaned)) {
      setTagDraft('');
      return;
    }
    setTags([...tags, cleaned]);
    setTagDraft('');
  }, [tagDraft, tags]);

  const handleTagKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLInputElement>) => {
      if (e.nativeEvent.isComposing) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAddTag();
      }
    },
    [handleAddTag]
  );

  const handleBulkSubmit = useCallback(() => {
    const lines = bulkInput
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
    if (lines.length === 0) return;

    const notes: CreatedStickyNote[] = lines.map((line, idx) => ({
      id: `bulk-note-${idx + 1}`,
      text: line,
      tone: activeTone,
      author,
      tags,
    }));
    setCreatedBatch(notes);
    onBulkCreate?.(notes);
    setBulkInput('');
    setBulkOpen(false);
  }, [activeTone, author, bulkInput, onBulkCreate, tags]);

  const merged = mergeProps({
    themeTarget: themeProps('StickyNoteBulkCreator', {
      tone: activeTone,
      bulkOpen,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 flex flex-col gap-3 w-full max-w-sm min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Sticky note and bulk creator" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2 min-w-0">
        <div className="inline-flex items-center gap-1.5" role="radiogroup" aria-label="Sticky note tone">
          {TONE_OPTIONS.map((option) => {
            const selected = activeTone === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={`${option.label} tone`}
                onClick={() => setActiveTone(option.id)}
                className={cx(
                  'prism-focus-ring h-5 w-5 rounded-full border-2 cursor-pointer',
                  selected ? 'scale-110' : 'opacity-75'
                )}
                style={{
                  backgroundColor: option.cssVar,
                  borderColor: selected ? 'var(--prism-text-primary)' : 'transparent',
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setBulkOpen(!bulkOpen)}
          className="prism-focus-ring prism-well h-7 px-2.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer border"
          style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_PRIMARY_MAIN }}
        >
          <Layers aria-hidden="true" className="w-3.5 h-3.5" />
          Bulk Mode
        </button>
      </div>

      <div
        className="rounded-xl p-3 border flex flex-col gap-2"
        style={{
          borderColor: `color-mix(in srgb, ${toneVar} 55%, var(--prism-divider))`,
          backgroundColor: `color-mix(in srgb, ${toneVar} 14%, transparent)`,
        }}
      >
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1 font-semibold" style={STYLE_TEXT_PRIMARY}>
            <StickyNote aria-hidden="true" className="w-3.5 h-3.5" style={{ color: toneVar }} />
            {author}
          </span>
          <span className="font-mono text-[10px] uppercase" style={STYLE_TEXT_SECONDARY}>
            {activeTone}
          </span>
        </div>

        <textarea
          aria-label="Sticky note text"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          rows={3}
          className="prism-focus-ring w-full bg-transparent text-xs leading-relaxed resize-none rounded-md p-1"
          style={STYLE_TEXT_PRIMARY}
        />

        <div className="flex flex-wrap items-center gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="prism-well px-2 py-0.5 rounded-full text-[10px] font-medium leading-none inline-flex items-center gap-1 border"
              style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
            >
              <Tag aria-hidden="true" className="w-2.5 h-2.5 block shrink-0 prism-contain-box" />
              <span className="leading-none">{tag}</span>
              <button
                type="button"
                aria-label={`Remove tag ${tag}`}
                onClick={() => setTags(tags.filter((t) => t !== tag))}
                className="w-3.5 h-3.5 p-0 rounded-full inline-flex items-center justify-center shrink-0 cursor-pointer opacity-70 hover:opacity-100"
              >
                <X aria-hidden="true" className="w-2.5 h-2.5 block shrink-0 prism-contain-box" />
              </button>
            </span>
          ))}
          <div className="inline-flex items-center gap-1">
            <input
              type="text"
              aria-label="Add sticky note tag"
              placeholder="Add tag..."
              value={tagDraft}
              onChange={(e) => setTagDraft(e.target.value)}
              onKeyDown={handleTagKeyDown}
              className="prism-focus-ring prism-well h-6 w-20 px-2 rounded-full text-[10px] border"
              style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
            />
            <button
              type="button"
              aria-label="Commit tag"
              onClick={handleAddTag}
              className="prism-focus-ring prism-well h-6 w-6 rounded-full inline-flex items-center justify-center cursor-pointer border"
              style={STYLE_BORDER_DIVIDER}
            >
              <Plus aria-hidden="true" className="w-3 h-3" style={STYLE_TEXT_PRIMARY} />
            </button>
          </div>
        </div>
      </div>

      {bulkOpen ? (
        <div
          role="dialog"
          aria-label="Bulk create sticky notes"
          className="prism-well rounded-xl p-3 flex flex-col gap-2 border"
          style={STYLE_BORDER_DIVIDER}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
              Paste one idea per line
            </span>
            <button
              type="button"
              aria-label="Close bulk mode"
              onClick={() => setBulkOpen(false)}
              className="prism-focus-ring h-6 w-6 rounded-md inline-flex items-center justify-center cursor-pointer"
            >
              <X aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_TEXT_SECONDARY} />
            </button>
          </div>
          <textarea
            aria-label="Bulk sticky note lines"
            placeholder={'Idea one\nIdea two\nIdea three'}
            value={bulkInput}
            onChange={(e) => setBulkInput(e.target.value)}
            rows={4}
            className="prism-focus-ring prism-slab rounded-lg p-2 text-xs border resize-none"
            style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
          />
          <button
            type="button"
            disabled={bulkInput.trim().length === 0}
            onClick={handleBulkSubmit}
            className="prism-focus-ring prism-btn-primary h-8 px-3 rounded-lg text-xs font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
          >
            Create Notes
          </button>
        </div>
      ) : null}

      {createdBatch.length > 0 ? (
        <div className="text-[11px] font-mono" role="status" aria-live="polite" style={STYLE_TEXT_SECONDARY}>
          Created {createdBatch.length} sticky notes from bulk paste.
        </div>
      ) : null}
    </div>
  );
}

export const StickyNoteBulkCreator = /*#__PURE__*/ memoWithDisplayName(
  StickyNoteBulkCreatorInner,
  'StickyNoteBulkCreator'
);
