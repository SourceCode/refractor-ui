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

export interface PropertyCategoryNode {
  readonly id: string;
  readonly label: string;
  readonly children?: ReadonlyArray<PropertyCategoryNode>;
  readonly content?: ReactNode;
}

export interface CategoryTreePropertyDialogProps extends BaseProps<HTMLDivElement> {
  /** Dialog title displayed in the top bar. */
  title?: string;
  /** Hierarchical category tree (e.g. Common Properties vs Configuration Properties). */
  categories: ReadonlyArray<PropertyCategoryNode>;
  /** Controlled active category id. */
  activeCategoryId?: string;
  /** Fired when the user selects a category node. */
  onActiveCategoryChange?: (id: string) => void;
  /** Optional top header bar (e.g. ConfigurationScopeBar). */
  scopeBar?: ReactNode;
  /** Enables the Apply button when form edits are pending. */
  dirty?: boolean;
  onOk?: () => void;
  onCancel?: () => void;
  onApply?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('category-tree-property-dialog');
const TREE_CLASS = /*#__PURE__*/ stableClassName('category-tree-property-dialog', 'tree');
const PANE_CLASS = /*#__PURE__*/ stableClassName('category-tree-property-dialog', 'pane');

function findFirstLeaf(nodes: ReadonlyArray<PropertyCategoryNode>): PropertyCategoryNode | undefined {
  for (const node of nodes) {
    if (node.content !== undefined) return node;
    if (node.children && node.children.length > 0) {
      const found = findFirstLeaf(node.children);
      if (found) return found;
    }
  }
  return nodes[0];
}

function findNodeById(
  nodes: ReadonlyArray<PropertyCategoryNode>,
  targetId: string
): PropertyCategoryNode | undefined {
  for (const node of nodes) {
    if (node.id === targetId) return node;
    if (node.children) {
      const found = findNodeById(node.children, targetId);
      if (found) return found;
    }
  }
  return undefined;
}

function collectExpandableIds(nodes: ReadonlyArray<PropertyCategoryNode>): string[] {
  const ids: string[] = [];
  for (const node of nodes) {
    if (node.children && node.children.length > 0) {
      ids.push(node.id);
      ids.push(...collectExpandableIds(node.children));
    }
  }
  return ids;
}

function CategoryTreePropertyDialogInner({
  title = 'Project Property Pages',
  categories,
  activeCategoryId,
  onActiveCategoryChange,
  scopeBar,
  dirty = false,
  onOk,
  onCancel,
  onApply,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: CategoryTreePropertyDialogProps) {
  const override = useComponentOverride('CategoryTreePropertyDialog');
  const [internalId, setInternalId] = useState<string>(() => findFirstLeaf(categories)?.id ?? '');
  const [expandedIds, setExpandedIds] = useState<ReadonlySet<string>>(
    () => new Set(collectExpandableIds(categories))
  );

  const selectedId = activeCategoryId ?? internalId;
  const activeNode = findNodeById(categories, selectedId) ?? findFirstLeaf(categories);

  const selectCategory = (id: string) => {
    if (activeCategoryId === undefined) setInternalId(id);
    onActiveCategoryChange?.(id);
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderTreeNodes = (nodes: ReadonlyArray<PropertyCategoryNode>, depth: number): ReactNode =>
    nodes.map((node) => {
      const hasChildren = Boolean(node.children && node.children.length > 0);
      const isExpanded = expandedIds.has(node.id);
      const isSelected = activeNode?.id === node.id;

      return (
        <div key={node.id} role="treeitem" aria-expanded={hasChildren ? isExpanded : undefined} aria-selected={isSelected}>
          <div className="flex items-center gap-1" style={{ paddingLeft: `${depth * 14}px` }}>
            {hasChildren ? (
              <button
                type="button"
                aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${node.label}`}
                onClick={() => toggleExpand(node.id)}
                className="prism-focus-prismatic w-5 h-5 inline-flex items-center justify-center rounded cursor-pointer"
                style={STYLE_TEXT_SECONDARY}
              >
                {isExpanded ? (
                  <ChevronDown aria-hidden="true" className="w-3.5 h-3.5 prism-contain-box" />
                ) : (
                  <ChevronRight aria-hidden="true" className="w-3.5 h-3.5 prism-contain-box" />
                )}
              </button>
            ) : (
              <span className="w-5 shrink-0" />
            )}
            <button
              type="button"
              onClick={() => selectCategory(node.id)}
              className={`prism-focus-prismatic flex-1 text-left px-2 py-1 rounded-lg text-xs truncate cursor-pointer ${
                isSelected ? 'prism-btn-primary font-semibold' : 'hover:opacity-100 opacity-85'
              }`}
              style={isSelected ? undefined : STYLE_TEXT_PRIMARY}
            >
              {node.label}
            </button>
          </div>
          {hasChildren && isExpanded && node.children ? (
            <div role="group">{renderTreeNodes(node.children, depth + 1)}</div>
          ) : null}
        </div>
      );
    });

  const merged = mergeProps({
    themeTarget: themeProps('CategoryTreePropertyDialog', { dirty }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden flex flex-col`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="dialog" aria-label={title} {...rest} {...merged}>
      <div
        className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
          {title}
        </h3>
        {activeNode ? (
          <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
            {activeNode.label}
          </span>
        ) : null}
      </div>

      {scopeBar ? (
        <div className="px-3 py-2 border-b" style={{ borderColor: 'var(--prism-border-divider)' }}>
          {scopeBar}
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] min-h-[220px]">
        <div
          role="tree"
          aria-label="Property categories"
          className={`${TREE_CLASS} p-2.5 border-b md:border-b-0 md:border-r space-y-0.5 overflow-y-auto`}
          style={{ borderColor: 'var(--prism-border-divider)' }}
        >
          {renderTreeNodes(categories, 0)}
        </div>
        <div className={`${PANE_CLASS} p-4 overflow-y-auto`}>
          {activeNode?.content ?? (
            <p className="text-xs" style={STYLE_TEXT_SECONDARY}>
              Select a configuration page on the left to edit its parameters.
            </p>
          )}
        </div>
      </div>

      <div
        className="px-4 py-2.5 border-t flex items-center justify-end gap-2"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <button
          type="button"
          onClick={onOk}
          className="prism-btn-primary prism-focus-prismatic rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer"
        >
          OK
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="prism-btn-secondary prism-focus-prismatic rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={!dirty}
          onClick={onApply}
          className="prism-btn-secondary prism-focus-prismatic rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
        >
          Apply
        </button>
      </div>
    </div>
  );
}

export const CategoryTreePropertyDialog = /*#__PURE__*/ memoWithDisplayName(
  CategoryTreePropertyDialogInner,
  'CategoryTreePropertyDialog'
);
