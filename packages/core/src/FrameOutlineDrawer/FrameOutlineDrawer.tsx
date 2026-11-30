'use client';

import { useCallback } from 'react';
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Frame, Navigation } from 'lucide-react';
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

export interface BoardFrameOutlineItem {
  id: string;
  title: string;
  aspect?: string;
  itemCount?: number;
}

export interface FrameOutlineDrawerProps extends BaseProps<HTMLDivElement> {
  /** Ordered list of board frames. */
  frames?: ReadonlyArray<BoardFrameOutlineItem>;
  /** Initial uncontrolled ordered list of frames. */
  defaultFrames?: ReadonlyArray<BoardFrameOutlineItem>;
  /** Controlled active/focused frame ID. */
  activeFrameId?: string;
  /** Initial uncontrolled active frame ID. */
  defaultActiveFrameId?: string;
  /** Controlled open state of the sidebar drawer. */
  open?: boolean;
  /** Initial uncontrolled open state (defaults to `true`). */
  defaultOpen?: boolean;
  /** Fired when drawer open state toggles. */
  onOpenChange?: (open: boolean) => void;
  /** Fired when user clicks a frame to jump camera to it. */
  onJumpToFrame?: (frame: BoardFrameOutlineItem) => void;
  /** Fired when user reorders frames via Move Up / Move Down. */
  onReorderFrames?: (nextFrames: ReadonlyArray<BoardFrameOutlineItem>) => void;
  /** Heading title for the drawer. */
  title?: string;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('frame-outline-drawer');

const DEFAULT_FRAMES: ReadonlyArray<BoardFrameOutlineItem> = [
  { id: 'frame-1', title: '1. Discovery & Goals', aspect: '16:9', itemCount: 12 },
  { id: 'frame-2', title: '2. User Journey Map', aspect: '16:9', itemCount: 24 },
  { id: 'frame-3', title: '3. Architecture Diagram', aspect: '4:3', itemCount: 9 },
  { id: 'frame-4', title: '4. Sprint Milestones', aspect: 'A4', itemCount: 15 },
];

function FrameOutlineDrawerInner({
  frames,
  defaultFrames = DEFAULT_FRAMES,
  activeFrameId,
  defaultActiveFrameId = DEFAULT_FRAMES[0]?.id ?? '',
  open,
  defaultOpen = true,
  onOpenChange,
  onJumpToFrame,
  onReorderFrames,
  title = 'Frames Outline',
  className,
  style,
  xstyle,
  ref,
  ...rest
}: FrameOutlineDrawerProps) {
  const override = useComponentOverride('FrameOutlineDrawer');
  const [orderedFrames, setOrderedFrames] = useControllableState<ReadonlyArray<BoardFrameOutlineItem>>({
    value: frames,
    defaultValue: defaultFrames,
    onChange: onReorderFrames,
  });
  const [selectedId, setSelectedId] = useControllableState<string>({
    value: activeFrameId,
    defaultValue: defaultActiveFrameId,
  });
  const [isOpen, setIsOpen] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const handleJump = useCallback(
    (frame: BoardFrameOutlineItem) => {
      setSelectedId(frame.id);
      onJumpToFrame?.(frame);
    },
    [onJumpToFrame, setSelectedId]
  );

  const handleMove = useCallback(
    (index: number, direction: -1 | 1) => {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= orderedFrames.length) return;
      const next = [...orderedFrames];
      const currentItem = next[index];
      const swapItem = next[targetIndex];
      if (!currentItem || !swapItem) return;
      next[index] = swapItem;
      next[targetIndex] = currentItem;
      setOrderedFrames(next);
    },
    [orderedFrames, setOrderedFrames]
  );

  const merged = mergeProps({
    themeTarget: themeProps('FrameOutlineDrawer', {
      open: isOpen,
      count: orderedFrames.length,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3 flex flex-col gap-2.5 w-full max-w-xs min-w-0 select-none`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label={title} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <Frame aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_PRIMARY_MAIN} />
          <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
            {title}
          </span>
          <span className="font-mono text-[10px] shrink-0" style={STYLE_TEXT_SECONDARY}>
            ({orderedFrames.length})
          </span>
        </div>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Collapse frames drawer' : 'Expand frames drawer'}
          onClick={() => setIsOpen(!isOpen)}
          className="prism-focus-ring prism-well h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer border"
          style={STYLE_BORDER_DIVIDER}
        >
          {isOpen ? (
            <ChevronLeft aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_TEXT_PRIMARY} />
          ) : (
            <ChevronRight aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_TEXT_PRIMARY} />
          )}
        </button>
      </div>

      {isOpen ? (
        orderedFrames.length === 0 ? (
          <p className="text-xs py-3 text-center" style={STYLE_TEXT_SECONDARY}>
            No frames on this board yet.
          </p>
        ) : (
          <ol className="flex flex-col gap-1.5 min-w-0">
            {orderedFrames.map((frame, index) => {
              const isActive = frame.id === selectedId;
              return (
                <li
                  key={frame.id}
                  data-frame-id={frame.id}
                  className={cx(
                    'prism-well rounded-xl px-2 py-1.5 flex items-center justify-between gap-2 border min-w-0',
                    isActive ? 'shadow-sm' : ''
                  )}
                  style={{
                    borderColor: isActive ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
                    backgroundColor: isActive
                      ? 'color-mix(in srgb, var(--prism-primary-main) 12%, transparent)'
                      : undefined,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleJump(frame)}
                    aria-current={isActive ? 'location' : undefined}
                    className="prism-focus-ring flex-1 min-w-0 text-left flex items-center gap-2 rounded-md px-1 py-0.5 cursor-pointer"
                  >
                    <Navigation
                      aria-hidden="true"
                      className="w-3 h-3 shrink-0"
                      style={isActive ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
                    />
                    <span className="flex flex-col min-w-0">
                      <span className="text-xs font-medium truncate" style={STYLE_TEXT_PRIMARY}>
                        {frame.title}
                      </span>
                      <span className="text-[10px] font-mono truncate" style={STYLE_TEXT_SECONDARY}>
                        {frame.aspect ?? 'Free'} · {frame.itemCount ?? 0} items
                      </span>
                    </span>
                  </button>

                  <div className="inline-flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label={`Move ${frame.title} up`}
                      disabled={index === 0}
                      onClick={() => handleMove(index, -1)}
                      className="prism-focus-ring prism-well h-6 w-6 rounded-md inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 border"
                      style={STYLE_BORDER_DIVIDER}
                    >
                      <ArrowUp aria-hidden="true" className="w-3 h-3" style={STYLE_TEXT_PRIMARY} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move ${frame.title} down`}
                      disabled={index === orderedFrames.length - 1}
                      onClick={() => handleMove(index, 1)}
                      className="prism-focus-ring prism-well h-6 w-6 rounded-md inline-flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 border"
                      style={STYLE_BORDER_DIVIDER}
                    >
                      <ArrowDown aria-hidden="true" className="w-3 h-3" style={STYLE_TEXT_PRIMARY} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        )
      ) : null}
    </div>
  );
}

export const FrameOutlineDrawer = /*#__PURE__*/ memoWithDisplayName(
  FrameOutlineDrawerInner,
  'FrameOutlineDrawer'
);
