'use client';

import { useState } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface TabOrderControlItem {
  readonly id: string;
  readonly label: string;
  readonly tabIndexOrder: number;
}

export interface TabOrderOverlayProps extends BaseProps<HTMLDivElement> {
  /** Controls displayed in the form with clickable tab-order sequence badges. */
  controls: ReadonlyArray<TabOrderControlItem>;
  /** Enables or disables the visual tab-order assignment overlay (default: true). */
  active?: boolean;
  /** Fired whenever the user clicks a control to assign the next sequence number. */
  onOrderChange?: (nextControls: TabOrderControlItem[]) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('tab-order-overlay');

function TabOrderOverlayInner({
  controls,
  active = true,
  onOrderChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: TabOrderOverlayProps) {
  const override = useComponentOverride('TabOrderOverlay');
  const [nextSeq, setNextSeq] = useState(1);

  const assignNextOrder = (controlId: string) => {
    if (!active) return;
    const assigned = nextSeq;
    const updated = controls.map((c) =>
      c.id === controlId ? { ...c, tabIndexOrder: assigned } : c
    );
    setNextSeq((prev) => (prev >= controls.length ? 1 : prev + 1));
    onOrderChange?.(updated);
  };

  const merged = mergeProps({
    themeTarget: themeProps('TabOrderOverlay', { active }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 space-y-3`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Tab-Order Visual Overlay" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>
          Tab-Order Mode {active ? '(Active)' : '(Off)'}
        </span>
        <span className="font-mono text-[11px]" style={STYLE_TEXT_SECONDARY}>
          Next badge: #{nextSeq}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {controls.map((ctrl) => (
          <button
            key={ctrl.id}
            type="button"
            disabled={!active}
            onClick={() => assignNextOrder(ctrl.id)}
            className="prism-crystal prism-focus-prismatic relative rounded-xl px-3.5 py-2.5 text-left text-xs font-medium cursor-pointer disabled:cursor-not-allowed"
            style={STYLE_TEXT_PRIMARY}
          >
            <span>{ctrl.label}</span>
            {active ? (
              <span
                data-tab-order-badge={String(ctrl.tabIndexOrder)}
                className="prism-btn-primary absolute -top-2 -left-2 w-6 h-6 rounded-full inline-flex items-center justify-center text-[11px] font-mono font-bold"
              >
                {ctrl.tabIndexOrder}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
}

export const TabOrderOverlay = /*#__PURE__*/ memoWithDisplayName(
  TabOrderOverlayInner,
  'TabOrderOverlay'
);
