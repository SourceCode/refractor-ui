'use client';

import type { ReactNode } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface ValueOverrideIndicatorProps extends BaseProps<HTMLDivElement> {
  /** Parameter label. */
  label: string;
  /** Inherited default value displayed for comparison or reset. */
  defaultValue: string;
  /** Current active value. */
  value: string;
  /** Optional explicit source label when inherited (default: `'Inherited'`). */
  inheritedSource?: string;
  /** Callback fired when the user clicks Reset to Default. */
  onReset?: () => void;
  /** Optional custom inline input control rendered on the right. */
  children?: ReactNode;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('value-override-indicator');

function ValueOverrideIndicatorInner({
  label,
  defaultValue,
  value,
  inheritedSource = 'Inherited',
  onReset,
  className,
  style,
  xstyle,
  ref,
  children,
  ...rest
}: ValueOverrideIndicatorProps) {
  const override = useComponentOverride('ValueOverrideIndicator');
  const isOverridden = value !== defaultValue;

  const merged = mergeProps({
    themeTarget: themeProps('ValueOverrideIndicator', { overridden: isOverridden }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged} data-overridden={String(isOverridden)}>
      <div className="flex items-center gap-2 min-w-0">
        <span
          aria-hidden="true"
          className="w-2 h-2 rounded-full shrink-0"
          style={{
            background: isOverridden ? 'var(--prism-primary)' : 'var(--prism-border-divider)',
          }}
        />
        <span
          className={`text-xs truncate ${isOverridden ? 'font-bold' : 'font-normal'}`}
          style={STYLE_TEXT_PRIMARY}
        >
          {label}
        </span>
        <span className="text-[10px] font-mono" style={STYLE_TEXT_SECONDARY}>
          ({isOverridden ? 'Overridden' : inheritedSource})
        </span>
      </div>

      <div className="flex items-center gap-2">
        {children ?? (
          <span className="text-xs font-mono" style={STYLE_TEXT_PRIMARY}>
            {value}
          </span>
        )}
        {isOverridden && onReset ? (
          <button
            type="button"
            onClick={onReset}
            aria-label={`Reset ${label} to default`}
            className="prism-btn-secondary prism-focus-prismatic rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer"
          >
            Reset to Default
          </button>
        ) : null}
      </div>
    </div>
  );
}

export const ValueOverrideIndicator = /*#__PURE__*/ memoWithDisplayName(
  ValueOverrideIndicatorInner,
  'ValueOverrideIndicator'
);
