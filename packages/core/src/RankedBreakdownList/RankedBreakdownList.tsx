'use client';

import { useMemo } from 'react';
import { BarChart3 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import {
  STYLE_BG_PRIMARY,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface RankedBreakdownItem {
  id: string;
  label: string;
  value: number;
  sublabel?: string;
}

type RankedBreakdownListBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface RankedBreakdownListProps extends RankedBreakdownListBaseProps {
  /** Ranked telemetry rows (endpoints, hosts, queries). */
  items?: ReadonlyArray<RankedBreakdownItem>;
  /** Widget title. */
  title?: string;
  /** Unit suffix appended to inline numeric values. */
  unit?: string;
  /** Callback invoked when a row is clicked. */
  onSelectItem?: (item: RankedBreakdownItem) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('ranked-breakdown-list');

const DEFAULT_ITEMS: ReadonlyArray<RankedBreakdownItem> = [
  { id: 'ep-1', label: 'POST /api/v2/checkout', value: 482, sublabel: 'checkout-svc' },
  { id: 'ep-2', label: 'GET /api/v2/catalog/search', value: 319, sublabel: 'catalog-svc' },
  { id: 'ep-3', label: 'POST /api/v2/payments/capture', value: 244, sublabel: 'payments-svc' },
  { id: 'ep-4', label: 'GET /api/v2/orders/history', value: 165, sublabel: 'orders-svc' },
  { id: 'ep-5', label: 'POST /api/v2/auth/token', value: 94, sublabel: 'auth-svc' },
];

function RankedBreakdownListInner({
  items = DEFAULT_ITEMS,
  title = 'Top Endpoints by P95 Latency',
  unit = 'ms',
  onSelectItem,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: RankedBreakdownListProps) {
  const override = useComponentOverride('RankedBreakdownList');

  const sorted = useMemo(
    () => [...items].sort((a, b) => b.value - a.value),
    [items]
  );

  const maxVal = useMemo(
    () => Math.max(1, ...sorted.map((item) => Math.max(0, item.value))),
    [sorted]
  );

  const merged = mergeProps({
    themeTarget: themeProps('RankedBreakdownList', { empty: sorted.length === 0 }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
          Top {sorted.length}
        </span>
      </div>

      {sorted.length === 0 ? (
        <div role="status" className="prism-well rounded-xl p-5 text-center text-xs" style={STYLE_TEXT_SECONDARY}>
          No breakdown metrics recorded for this timeframe.
        </div>
      ) : (
        <ol className="flex flex-col gap-2">
          {sorted.map((item, idx) => {
            const pct = clampNumber((Math.max(0, item.value) / maxVal) * 100, 2, 100);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelectItem?.(item)}
                  className="w-full text-left prism-well rounded-xl px-3 py-2 flex flex-col gap-1.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono font-bold w-5 shrink-0" style={STYLE_TEXT_SECONDARY}>
                        #{idx + 1}
                      </span>
                      <span className="font-mono font-medium truncate" style={STYLE_TEXT_PRIMARY}>
                        {item.label}
                      </span>
                      {item.sublabel ? (
                        <span className="hidden sm:inline text-[11px] truncate" style={STYLE_TEXT_SECONDARY}>
                          ({item.sublabel})
                        </span>
                      ) : null}
                    </div>
                    <span className="font-mono font-semibold shrink-0" style={STYLE_TEXT_PRIMARY}>
                      {item.value}
                      {unit ? ` ${unit}` : ''}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden prism-chip">
                    <div
                      className="h-full rounded-full"
                      style={{ ...STYLE_BG_PRIMARY, width: `${pct.toFixed(1)}%` }}
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

export const RankedBreakdownList = /*#__PURE__*/ memoWithDisplayName(
  RankedBreakdownListInner,
  'RankedBreakdownList'
);
