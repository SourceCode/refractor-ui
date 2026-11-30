'use client';

import type { ReactNode } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface GroupBoxFrameProps extends BaseProps<HTMLFieldSetElement> {
  /** Inset top-left title rendered inside the fieldset border. */
  title: string;
  /** Optional short helper caption rendered below the title inside the frame. */
  description?: string;
  /** Disables all native form controls nested inside the group box. */
  disabled?: boolean;
  children?: ReactNode;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('group-box-frame');
const LEGEND_CLASS = /*#__PURE__*/ stableClassName('group-box-frame', 'legend');

function GroupBoxFrameInner({
  title,
  description,
  disabled = false,
  className,
  style,
  xstyle,
  ref,
  children,
  ...rest
}: GroupBoxFrameProps) {
  const override = useComponentOverride('GroupBoxFrame');

  const merged = mergeProps({
    themeTarget: themeProps('GroupBoxFrame', { disabled }),
    baseClassName: `${ROOT_CLASS} prism-well rounded-xl border px-3.5 pt-2.5 pb-3.5 ${
      disabled ? 'opacity-60' : ''
    }`,
    overrideClassName: override?.className,
    userClassName: className,
    baseStyle: { borderColor: 'var(--prism-border-divider)' },
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <fieldset ref={ref} disabled={disabled} {...rest} {...merged}>
      <legend
        className={`${LEGEND_CLASS} px-1.5 text-xs font-semibold tracking-tight`}
        style={STYLE_TEXT_PRIMARY}
      >
        {title}
      </legend>
      {description ? (
        <p className="mb-2.5 text-[11px]" style={STYLE_TEXT_SECONDARY}>
          {description}
        </p>
      ) : null}
      <div className="space-y-2">{children}</div>
    </fieldset>
  );
}

export const GroupBoxFrame = /*#__PURE__*/ memoWithDisplayName(
  GroupBoxFrameInner,
  'GroupBoxFrame'
);
