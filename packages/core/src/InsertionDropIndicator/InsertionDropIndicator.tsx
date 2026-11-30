'use client';

import { Plus } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_BG_PRIMARY, STYLE_TEXT_PRIMARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type DropIndicatorOrientation = 'horizontal' | 'vertical';

export interface InsertionDropIndicatorProps extends BaseProps<HTMLDivElement> {
  /** Guide bar orientation (`horizontal` between rows or `vertical` between columns). */
  orientation?: DropIndicatorOrientation;
  /** Whether a dragged block is actively hovering this drop slot. */
  active?: boolean;
  /** Optional slot pill label displayed at the center of the guide bar. */
  label?: string;
  /** Optional quick-insert click handler on the center badge. */
  onInsert?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('insertion-drop-indicator');

function InsertionDropIndicatorInner({
  orientation = 'horizontal',
  active = true,
  label = 'Drop block here',
  onInsert,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: InsertionDropIndicatorProps) {
  const override = useComponentOverride('InsertionDropIndicator');
  const isHorizontal = orientation === 'horizontal';

  const merged = mergeProps({
    themeTarget: themeProps('InsertionDropIndicator', { orientation, active }),
    baseClassName: cx(
      ROOT_CLASS,
      'relative flex items-center justify-center select-none',
      isHorizontal ? 'w-full py-2 flex-row' : 'h-full min-h-[96px] px-2 flex-col',
      active ? 'opacity-100' : 'opacity-45'
    ),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      aria-label={label}
      {...rest}
      {...merged}
    >
      <span
        aria-hidden="true"
        className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
        style={STYLE_BG_PRIMARY}
      />
      <span
        aria-hidden="true"
        className={cx(
          'rounded-full',
          isHorizontal ? 'h-0.5 flex-1' : 'w-0.5 flex-1 min-h-[24px]'
        )}
        style={STYLE_BG_PRIMARY}
      />
      {onInsert ? (
        <button
          type="button"
          onClick={onInsert}
          className="prism-btn-primary prism-focus-ring px-2.5 py-0.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus aria-hidden="true" className="w-3 h-3" />
          <span>{label}</span>
        </button>
      ) : (
        <span
          className="prism-crystal px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0"
          style={STYLE_TEXT_PRIMARY}
        >
          {label}
        </span>
      )}
      <span
        aria-hidden="true"
        className={cx(
          'rounded-full',
          isHorizontal ? 'h-0.5 flex-1' : 'w-0.5 flex-1 min-h-[24px]'
        )}
        style={STYLE_BG_PRIMARY}
      />
      <span
        aria-hidden="true"
        className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
        style={STYLE_BG_PRIMARY}
      />
    </div>
  );
}

export const InsertionDropIndicator = /*#__PURE__*/ memoWithDisplayName(
  InsertionDropIndicatorInner,
  'InsertionDropIndicator'
);
