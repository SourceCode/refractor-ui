'use client';

import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface WatchVariableNode {
  readonly id: string;
  readonly name: string;
  readonly value: string;
  readonly typeName: string;
  readonly pinned?: boolean;
  readonly children?: ReadonlyArray<WatchVariableNode>;
}

export interface WatchLocalsInspectorProps extends BaseProps<HTMLDivElement> {
  /** Panel heading (default: `'Watch & Locals'`). */
  title?: string;
  /** Hierarchical runtime variables and nested object properties. */
  variables: ReadonlyArray<WatchVariableNode>;
  /** Fired when a variable value is edited inline. */
  onValueEdit?: (id: string, nextValue: string) => void;
  /** Fired when a variable is pinned/unpinned to source. */
  onTogglePin?: (id: string) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('watch-locals-inspector');

function WatchLocalsInspectorInner({
  title = 'Watch & Locals',
  variables,
  onValueEdit,
  onTogglePin,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: WatchLocalsInspectorProps) {
  const override = useComponentOverride('WatchLocalsInspector');
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() =>
    new Set(variables.filter((v) => v.children && v.children.length > 0).map((v) => v.id))
  );

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderRows = (nodes: ReadonlyArray<WatchVariableNode>, depth: number): ReactNode[] => {
    const out: ReactNode[] = [];
    for (const node of nodes) {
      const hasChildren = Boolean(node.children && node.children.length > 0);
      const isExpanded = expanded.has(node.id);
      out.push(
        <tr
          key={node.id}
          className="border-b"
          style={{ borderColor: 'var(--prism-border-divider)' }}
        >
          <td className="px-2.5 py-1.5 font-mono font-medium whitespace-nowrap" style={STYLE_TEXT_PRIMARY}>
            <div className="inline-flex items-center gap-1" style={{ paddingLeft: `${depth * 14}px` }}>
              {hasChildren ? (
                <button
                  type="button"
                  aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${node.name}`}
                  aria-expanded={isExpanded}
                  onClick={() => toggleExpand(node.id)}
                  className="prism-focus-prismatic w-4 h-4 inline-flex items-center justify-center rounded cursor-pointer"
                  style={STYLE_TEXT_SECONDARY}
                >
                  {isExpanded ? (
                    <ChevronDown aria-hidden="true" className="w-3 h-3 prism-contain-box" />
                  ) : (
                    <ChevronRight aria-hidden="true" className="w-3 h-3 prism-contain-box" />
                  )}
                </button>
              ) : (
                <span className="w-4 inline-block" />
              )}
              <span>{node.name}</span>
            </div>
          </td>
          <td className="px-2.5 py-1">
            <input
              type="text"
              aria-label={`Value of ${node.name}`}
              value={node.value}
              onChange={(e) => onValueEdit?.(node.id, e.target.value)}
              className="w-full bg-transparent text-xs font-mono focus-visible:outline-none"
              style={STYLE_TEXT_PRIMARY}
            />
          </td>
          <td className="px-2.5 py-1.5 font-mono text-[11px]" style={STYLE_TEXT_SECONDARY}>
            {node.typeName}
          </td>
          <td className="px-2.5 py-1.5 text-right">
            <button
              type="button"
              aria-pressed={Boolean(node.pinned)}
              aria-label={`Pin ${node.name} to source`}
              onClick={() => onTogglePin?.(node.id)}
              className={`prism-focus-prismatic rounded-full px-2 py-0.5 text-[10px] cursor-pointer ${
                node.pinned ? 'prism-btn-primary' : 'prism-btn-secondary'
              }`}
            >
              {node.pinned ? 'Pinned' : 'Pin'}
            </button>
          </td>
        </tr>
      );
      if (hasChildren && isExpanded && node.children) {
        out.push(...renderRows(node.children, depth + 1));
      }
    }
    return out;
  };

  const merged = mergeProps({
    themeTarget: themeProps('WatchLocalsInspector'),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label={title} {...rest} {...merged}>
      <div className="px-3.5 py-2 border-b text-xs font-semibold" style={{ borderColor: 'var(--prism-border-divider)', ...STYLE_TEXT_PRIMARY }}>
        {title}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="border-b prism-well" style={{ borderColor: 'var(--prism-border-divider)' }}>
              <th className="text-left px-2.5 py-1.5 font-semibold" style={STYLE_TEXT_SECONDARY}>Name</th>
              <th className="text-left px-2.5 py-1.5 font-semibold" style={STYLE_TEXT_SECONDARY}>Value</th>
              <th className="text-left px-2.5 py-1.5 font-semibold" style={STYLE_TEXT_SECONDARY}>Type</th>
              <th className="text-right px-2.5 py-1.5 font-semibold" style={STYLE_TEXT_SECONDARY}>Pin</th>
            </tr>
          </thead>
          <tbody>{renderRows(variables, 0)}</tbody>
        </table>
      </div>
    </div>
  );
}

export const WatchLocalsInspector = /*#__PURE__*/ memoWithDisplayName(
  WatchLocalsInspectorInner,
  'WatchLocalsInspector'
);
