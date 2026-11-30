'use client';

import { useCallback, useId, useMemo } from 'react';
import { AtSign, CheckCircle2, MapPin, MessageSquare } from 'lucide-react';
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

export type CommentPinFilterKind = 'unresolved' | 'mentions' | 'resolved';

export interface SpatialCommentPin {
  id: string;
  author: string;
  body: string;
  xPercent: number;
  yPercent: number;
  resolved: boolean;
  mentionsMe?: boolean;
}

export interface SpatialCommentPinFilterProps extends BaseProps<HTMLDivElement> {
  /** Coordinate-anchored comment pins on the canvas. */
  pins?: ReadonlyArray<SpatialCommentPin>;
  /** Controlled active filter (`'unresolved' | 'mentions' | 'resolved'`). */
  filter?: CommentPinFilterKind;
  /** Initial uncontrolled active filter (defaults to `'unresolved'`). */
  defaultFilter?: CommentPinFilterKind;
  /** Callback when the active filter changes. */
  onFilterChange?: (filter: CommentPinFilterKind) => void;
  /** Controlled selected pin ID. */
  selectedPinId?: string | null;
  /** Initial uncontrolled selected pin ID. */
  defaultSelectedPinId?: string | null;
  /** Callback invoked when a pin is clicked. */
  onSelectPin?: (pin: SpatialCommentPin) => void;
  /** Disables filter buttons and pin selection. */
  disabled?: boolean;
}

const DEFAULT_PINS: ReadonlyArray<SpatialCommentPin> = [
  {
    id: 'pin-1',
    author: 'Maya',
    body: '@you Can we increase backdrop blur on the hero glass card?',
    xPercent: 24,
    yPercent: 30,
    resolved: false,
    mentionsMe: true,
  },
  {
    id: 'pin-2',
    author: 'Devon',
    body: 'Align footer spacing to 16px grid token.',
    xPercent: 64,
    yPercent: 44,
    resolved: false,
    mentionsMe: false,
  },
  {
    id: 'pin-3',
    author: 'Sora',
    body: '@you Contrast ratio verified at 7.4:1 — ready to ship.',
    xPercent: 48,
    yPercent: 74,
    resolved: true,
    mentionsMe: true,
  },
];

const FILTERS: ReadonlyArray<{ id: CommentPinFilterKind; label: string }> = [
  { id: 'unresolved', label: 'Unresolved' },
  { id: 'mentions', label: '@Mentions' },
  { id: 'resolved', label: 'Resolved' },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('spatial-comment-pin-filter');

function renderFilterIcon(filter: CommentPinFilterKind) {
  switch (filter) {
    case 'unresolved':
      return <MessageSquare aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
    case 'mentions':
      return <AtSign aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
    case 'resolved':
      return <CheckCircle2 aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
  }
}

function SpatialCommentPinFilterInner({
  pins = DEFAULT_PINS,
  filter,
  defaultFilter = 'unresolved',
  onFilterChange,
  selectedPinId,
  defaultSelectedPinId = null,
  onSelectPin,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: SpatialCommentPinFilterProps) {
  const override = useComponentOverride('SpatialCommentPinFilter');
  const headingId = useId();

  const [activeFilter, setActiveFilter] = useControllableState<CommentPinFilterKind>({
    value: filter,
    defaultValue: defaultFilter,
    onChange: onFilterChange,
  });

  const [activePinId, setActivePinId] = useControllableState<string | null>({
    value: selectedPinId,
    defaultValue: defaultSelectedPinId,
  });

  const visiblePins = useMemo<ReadonlyArray<SpatialCommentPin>>(() => {
    switch (activeFilter) {
      case 'unresolved':
        return pins.filter((p) => !p.resolved);
      case 'mentions':
        return pins.filter((p) => Boolean(p.mentionsMe));
      case 'resolved':
        return pins.filter((p) => p.resolved);
    }
  }, [activeFilter, pins]);

  const selectedPin = useMemo<SpatialCommentPin | null>(
    () => visiblePins.find((p) => p.id === activePinId) ?? visiblePins[0] ?? null,
    [activePinId, visiblePins]
  );

  const handleSelectPin = useCallback(
    (pin: SpatialCommentPin) => {
      if (disabled) {
        return;
      }
      setActivePinId(pin.id);
      onSelectPin?.(pin);
    },
    [disabled, onSelectPin, setActivePinId]
  );

  const merged = mergeProps({
    themeTarget: themeProps('SpatialCommentPinFilter', {
      filter: activeFilter,
      visibleCount: visiblePins.length,
      disabled,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab flex flex-col gap-3 p-4 w-full max-w-full min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div
      ref={ref}
      role="region"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : headingId}
      {...rest}
      {...merged}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            <MapPin className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Spatial Comment Pins
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {visiblePins.length} matching thread{visiblePins.length === 1 ? '' : 's'}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Comment pin filter"
          className="prism-well p-1 rounded-full inline-flex flex-wrap items-center gap-1"
        >
          {FILTERS.map((item) => {
            const active = activeFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={disabled}
                aria-pressed={active}
                data-testid={`pin-filter-${item.id}`}
                onClick={() => setActiveFilter(item.id)}
                className={cx(
                  'prism-focus-ring h-7 px-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
                  active ? 'prism-crystal' : 'border-transparent'
                )}
                style={{
                  color: active ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
                  borderColor: active ? 'var(--prism-primary-main)' : 'transparent',
                }}
              >
                {renderFilterIcon(item.id)}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        data-testid="comment-pin-stage"
        className="prism-well relative rounded-xl border w-full h-[176px] overflow-hidden"
        style={STYLE_BORDER_DIVIDER}
      >
        {visiblePins.map((pin, idx) => {
          const isSelected = selectedPin?.id === pin.id;
          return (
            <button
              key={pin.id}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              aria-label={`Comment pin by ${pin.author}`}
              data-testid={`comment-pin-${pin.id}`}
              onClick={() => handleSelectPin(pin)}
              className="prism-crystal prism-focus-ring absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full inline-flex items-center justify-center text-xs font-bold border cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                left: `${pin.xPercent}%`,
                top: `${pin.yPercent}%`,
                borderColor: isSelected ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
                backgroundColor: isSelected ? 'var(--prism-primary-main)' : undefined,
                color: isSelected
                  ? 'var(--prism-primary-contrast)'
                  : 'var(--prism-text-primary)',
              }}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {selectedPin ? (
        <div
          data-testid="selected-pin-card"
          className="prism-crystal rounded-xl p-3 border flex flex-col gap-1"
          style={STYLE_BORDER_DIVIDER}
        >
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>
              {selectedPin.author}
            </span>
            <span className="text-[11px]" style={STYLE_TEXT_SECONDARY}>
              ({selectedPin.xPercent}%, {selectedPin.yPercent}%) ·{' '}
              {selectedPin.resolved ? 'Resolved' : 'Unresolved'}
            </span>
          </div>
          <p className="text-xs" style={STYLE_TEXT_SECONDARY}>
            {selectedPin.body}
          </p>
        </div>
      ) : (
        <div className="text-xs text-center py-2" style={STYLE_TEXT_SECONDARY}>
          No comment pins match this filter.
        </div>
      )}
    </div>
  );
}

export const SpatialCommentPinFilter = /*#__PURE__*/ memoWithDisplayName(
  SpatialCommentPinFilterInner,
  'SpatialCommentPinFilter'
);
