'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, Filter } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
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

export interface FacetOption {
  value: string;
  count: number;
}

export interface FacetGroup {
  key: string;
  label: string;
  options: ReadonlyArray<FacetOption>;
}

type FacetTagSidebarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface FacetTagSidebarProps extends FacetTagSidebarBaseProps {
  /** Indexed facet groups (status code, service, host, env). */
  groups?: ReadonlyArray<FacetGroup>;
  /** Callback fired when selected facet filters change. */
  onChange?: (selected: Record<string, ReadonlyArray<string>>) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('facet-tag-sidebar');

const DEFAULT_GROUPS: ReadonlyArray<FacetGroup> = [
  {
    key: 'status',
    label: 'Status Code',
    options: [
      { value: '200', count: 12480 },
      { value: '429', count: 148 },
      { value: '504', count: 62 },
    ],
  },
  {
    key: 'service',
    label: 'Service',
    options: [
      { value: 'checkout-svc', count: 5210 },
      { value: 'payments-svc', count: 3890 },
      { value: 'auth-svc', count: 3590 },
    ],
  },
  {
    key: 'env',
    label: 'Environment',
    options: [
      { value: 'prod', count: 11200 },
      { value: 'staging', count: 1490 },
    ],
  },
];

function FacetTagSidebarInner({
  groups = DEFAULT_GROUPS,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: FacetTagSidebarProps) {
  const override = useComponentOverride('FacetTagSidebar');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<Record<string, string[]>>({});

  const toggleGroup = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleOption = (groupKey: string, value: string) => {
    const current = Object.prototype.hasOwnProperty.call(selected, groupKey) ? selected[groupKey] ?? [] : [];
    const nextList = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    const nextMap = { ...selected, [groupKey]: nextList };
    setSelected(nextMap);
    onChange?.(nextMap);
  };

  const merged = mergeProps({
    themeTarget: themeProps('FacetTagSidebar', { groups: groups.length }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
        <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
          Facet Filters
        </h3>
      </div>

      <div className="flex flex-col gap-2">
        {groups.map((group) => {
          const isCollapsed = Boolean(collapsed[group.key]);
          const activeValues = Object.prototype.hasOwnProperty.call(selected, group.key)
            ? selected[group.key] ?? []
            : [];
          return (
            <div key={group.key} className="prism-well rounded-xl p-2.5 border" style={STYLE_BORDER_DIVIDER}>
              <button
                type="button"
                aria-expanded={!isCollapsed}
                onClick={() => toggleGroup(group.key)}
                className="w-full flex items-center justify-between text-xs font-semibold cursor-pointer"
                style={STYLE_TEXT_PRIMARY}
              >
                <span>{group.label}</span>
                {isCollapsed ? (
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              {!isCollapsed ? (
                <div className="mt-2 flex flex-col gap-1.5">
                  {group.options.map((opt) => {
                    const checked = activeValues.includes(opt.value);
                    return (
                      <label
                        key={opt.value}
                        className="flex items-center justify-between gap-2 text-xs cursor-pointer"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleOption(group.key, opt.value)}
                            className="cursor-pointer"
                          />
                          <span className="font-mono truncate" style={STYLE_TEXT_PRIMARY}>
                            {opt.value}
                          </span>
                        </span>
                        <span className="font-mono text-[11px]" style={STYLE_TEXT_SECONDARY}>
                          {opt.count.toLocaleString()}
                        </span>
                      </label>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const FacetTagSidebar = /*#__PURE__*/ memoWithDisplayName(
  FacetTagSidebarInner,
  'FacetTagSidebar'
);
