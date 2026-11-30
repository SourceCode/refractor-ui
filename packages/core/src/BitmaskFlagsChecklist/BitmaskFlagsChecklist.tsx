'use client';

import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface BitmaskFlagDef {
  readonly constant: string;
  readonly bit: number;
  readonly description?: string;
}

type BitmaskFlagsChecklistBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface BitmaskFlagsChecklistProps extends BitmaskFlagsChecklistBaseProps {
  /** Heading for the bitmask group (default: `'Window Style Flags'`). */
  label?: string;
  /** Flag definitions mapping constant names to power-of-two bit values. */
  flags: ReadonlyArray<BitmaskFlagDef>;
  /** Combined bitmask integer value. */
  value: number;
  /** Fired with the updated integer bitmask and pipe-delimited expression. */
  onChange: (nextMask: number, expression: string) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('bitmask-flags-checklist');

export function formatBitmaskExpression(
  mask: number,
  flags: ReadonlyArray<BitmaskFlagDef>
): string {
  const active = flags.filter((f) => (mask & f.bit) === f.bit && f.bit !== 0);
  if (active.length === 0) return '0';
  return active.map((f) => f.constant).join(' | ');
}

function BitmaskFlagsChecklistInner({
  label = 'Window Style Flags',
  flags,
  value,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: BitmaskFlagsChecklistProps) {
  const override = useComponentOverride('BitmaskFlagsChecklist');
  const expression = formatBitmaskExpression(value, flags);
  const hexMask = `0x${(value >>> 0).toString(16).toUpperCase().padStart(8, '0')}`;

  const toggleFlag = (bit: number) => {
    const nextMask = (value & bit) === bit ? value & ~bit : value | bit;
    onChange(nextMask, formatBitmaskExpression(nextMask, flags));
  };

  const merged = mergeProps({
    themeTarget: themeProps('BitmaskFlagsChecklist'),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 space-y-2.5`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="group" aria-label={label} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
          {label}
        </span>
        <span className="text-[11px] font-mono tabular-nums" style={STYLE_TEXT_SECONDARY}>
          {hexMask} ({value})
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {flags.map((flag) => {
          const checked = (value & flag.bit) === flag.bit && flag.bit !== 0;
          return (
            <label
              key={flag.constant}
              className="prism-well rounded-xl px-2.5 py-1.5 flex items-center gap-2 text-xs cursor-pointer"
              style={STYLE_TEXT_PRIMARY}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleFlag(flag.bit)}
              />
              <span className="font-mono font-medium truncate">{flag.constant}</span>
              <span className="ml-auto text-[10px] font-mono opacity-70" style={STYLE_TEXT_SECONDARY}>
                0x{flag.bit.toString(16).toUpperCase()}
              </span>
            </label>
          );
        })}
      </div>

      <code
        className="block prism-well rounded-xl px-2.5 py-1.5 text-[11px] font-mono overflow-x-auto"
        style={STYLE_TEXT_SECONDARY}
      >
        {expression}
      </code>
    </div>
  );
}

export const BitmaskFlagsChecklist = /*#__PURE__*/ memoWithDisplayName(
  BitmaskFlagsChecklistInner,
  'BitmaskFlagsChecklist'
);
