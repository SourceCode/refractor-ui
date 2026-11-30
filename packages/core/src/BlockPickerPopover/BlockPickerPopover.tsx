'use client';

import { useState } from 'react';
import {
  AlignLeft,
  ChevronDownSquare,
  Code2,
  FormInput,
  Heading,
  Image,
  MapPin,
  MousePointerClick,
  Plus,
  Search,
  Space,
  Video,
} from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type BuilderBlockType =
  | 'heading'
  | 'rich-text'
  | 'image'
  | 'video'
  | 'button'
  | 'form'
  | 'map'
  | 'embed'
  | 'spacer'
  | 'accordion';

export interface BlockWidgetOption {
  type: BuilderBlockType;
  label: string;
  category: string;
}

type BlockPickerBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface BlockPickerPopoverProps extends BlockPickerBaseProps {
  /** Controlled open state of the widget popover. */
  open?: boolean;
  /** Initial open state when uncontrolled (defaults to true for inline inspection). */
  defaultOpen?: boolean;
  /** Fired when popover open state toggles. */
  onOpenChange?: (open: boolean) => void;
  /** Available widget definitions. */
  widgets?: ReadonlyArray<BlockWidgetOption>;
  /** Fired when a widget is selected. */
  onSelectBlock?: (widget: BlockWidgetOption) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('block-picker-popover');
const DEFAULT_WIDGETS: ReadonlyArray<BlockWidgetOption> = /*#__PURE__*/ Object.freeze([
  { type: 'heading', label: 'Heading', category: 'Typography' },
  { type: 'rich-text', label: 'Rich Text', category: 'Typography' },
  { type: 'image', label: 'Image', category: 'Media' },
  { type: 'video', label: 'Video', category: 'Media' },
  { type: 'button', label: 'Button', category: 'Interactive' },
  { type: 'form', label: 'Form', category: 'Interactive' },
  { type: 'map', label: 'Map', category: 'Location' },
  { type: 'embed', label: 'Embed', category: 'Code' },
  { type: 'spacer', label: 'Spacer', category: 'Layout' },
  { type: 'accordion', label: 'Accordion', category: 'Layout' },
]);

function renderWidgetIcon(type: BuilderBlockType) {
  switch (type) {
    case 'heading':
      return <Heading aria-hidden="true" className="w-4 h-4 shrink-0" />;
    case 'rich-text':
      return <AlignLeft aria-hidden="true" className="w-4 h-4 shrink-0" />;
    case 'image':
      return <Image aria-hidden="true" className="w-4 h-4 shrink-0" />;
    case 'video':
      return <Video aria-hidden="true" className="w-4 h-4 shrink-0" />;
    case 'button':
      return <MousePointerClick aria-hidden="true" className="w-4 h-4 shrink-0" />;
    case 'form':
      return <FormInput aria-hidden="true" className="w-4 h-4 shrink-0" />;
    case 'map':
      return <MapPin aria-hidden="true" className="w-4 h-4 shrink-0" />;
    case 'embed':
      return <Code2 aria-hidden="true" className="w-4 h-4 shrink-0" />;
    case 'spacer':
      return <Space aria-hidden="true" className="w-4 h-4 shrink-0" />;
    case 'accordion':
      return <ChevronDownSquare aria-hidden="true" className="w-4 h-4 shrink-0" />;
  }
}

function BlockPickerPopoverInner({
  open: controlledOpen,
  defaultOpen = true,
  onOpenChange,
  widgets = DEFAULT_WIDGETS,
  onSelectBlock,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: BlockPickerPopoverProps) {
  const override = useComponentOverride('BlockPickerPopover');
  const [internalOpen, setInternalOpen] = useState<boolean>(defaultOpen);
  const [query, setQuery] = useState<string>('');

  const isOpen = controlledOpen ?? internalOpen;

  const toggleOpen = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? widgets.filter(
        (w) =>
          w.label.toLowerCase().includes(normalizedQuery) ||
          w.category.toLowerCase().includes(normalizedQuery)
      )
    : widgets;

  const merged = mergeProps({
    themeTarget: themeProps('BlockPickerPopover', { open: isOpen }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 flex flex-col gap-3 w-full max-w-md`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Block Picker Popover" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={toggleOpen}
          className="prism-btn-primary prism-focus-ring px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus aria-hidden="true" className="w-3.5 h-3.5" />
          <span>Add Block</span>
        </button>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {filtered.length} widgets
        </span>
      </div>

      {isOpen ? (
        <div role="dialog" aria-label="Choose a block widget" className="prism-well rounded-xl p-3 flex flex-col gap-2.5">
          <div className="relative flex items-center">
            <Search aria-hidden="true" className="w-3.5 h-3.5 absolute left-2.5 pointer-events-none" style={STYLE_TEXT_SECONDARY} />
            <input
              type="search"
              aria-label="Search blocks"
              placeholder="Search blocks (Heading, Video, Form...)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="prism-input prism-focus-ring w-full pl-8 pr-3 py-1.5 rounded-lg text-xs"
              style={STYLE_TEXT_PRIMARY}
            />
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {filtered.map((widget) => (
                <button
                  key={widget.type}
                  type="button"
                  onClick={() => onSelectBlock?.(widget)}
                  className="prism-crystal prism-focus-ring rounded-xl p-2.5 flex flex-col items-start gap-1 text-left cursor-pointer hover:opacity-90"
                >
                  <span style={STYLE_TEXT_PRIMARY}>{renderWidgetIcon(widget.type)}</span>
                  <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
                    {widget.label}
                  </span>
                  <span className="text-[10px]" style={STYLE_TEXT_SECONDARY}>
                    {widget.category}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-center py-3" style={STYLE_TEXT_SECONDARY}>
              No blocks matching "{query}"
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}

export const BlockPickerPopover = /*#__PURE__*/ memoWithDisplayName(
  BlockPickerPopoverInner,
  'BlockPickerPopover'
);
