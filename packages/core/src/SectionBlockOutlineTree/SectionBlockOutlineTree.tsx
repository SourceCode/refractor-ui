'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Eye, EyeOff, Layers, Plus } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type OutlineNodeKind = 'header' | 'section' | 'block' | 'footer';

export interface OutlineTreeNode {
  id: string;
  label: string;
  kind: OutlineNodeKind;
  visible?: boolean;
  children?: ReadonlyArray<OutlineTreeNode>;
}

type OutlineBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface SectionBlockOutlineTreeProps extends OutlineBaseProps {
  /** Hierarchical list of Header, Sections, nested Blocks, and Footer. */
  nodes?: ReadonlyArray<OutlineTreeNode>;
  /** Controlled selected node ID. */
  selectedId?: string;
  /** Fired when a node is selected. */
  onSelect?: (nodeId: string) => void;
  /** Fired when node visibility is toggled. */
  onToggleVisibility?: (nodeId: string, nextVisible: boolean) => void;
  /** Fired when a top-level node is reordered up or down. */
  onReorder?: (nodeId: string, direction: 'up' | 'down') => void;
  /** Fired when `+ Add Section` is clicked. */
  onAddSection?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('section-block-outline-tree');
const DEFAULT_NODES: ReadonlyArray<OutlineTreeNode> = /*#__PURE__*/ Object.freeze([
  { id: 'hdr', label: 'Site Header', kind: 'header', visible: true, children: [{ id: 'hdr-nav', label: 'Nav Menu', kind: 'block', visible: true }] },
  {
    id: 'sec-hero',
    label: 'Hero Section',
    kind: 'section',
    visible: true,
    children: [
      { id: 'blk-h1', label: 'Display Heading', kind: 'block', visible: true },
      { id: 'blk-cta', label: 'CTA Button Group', kind: 'block', visible: true },
    ],
  },
  { id: 'sec-feat', label: 'Feature Grid', kind: 'section', visible: true, children: [{ id: 'blk-cards', label: '3-Col Feature Cards', kind: 'block', visible: true }] },
  { id: 'ftr', label: 'Site Footer', kind: 'footer', visible: true },
]);

function SectionBlockOutlineTreeInner({
  nodes = DEFAULT_NODES,
  selectedId: controlledSelected,
  onSelect,
  onToggleVisibility,
  onReorder,
  onAddSection,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SectionBlockOutlineTreeProps) {
  const override = useComponentOverride('SectionBlockOutlineTree');
  const [internalSelected, setInternalSelected] = useState<string>(nodes[0]?.id ?? '');
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set());
  const [hiddenMap, setHiddenMap] = useState<ReadonlyMap<string, boolean>>(() => new Map());

  const activeSelected = controlledSelected ?? internalSelected;

  const handleSelect = (id: string) => {
    if (controlledSelected === undefined) setInternalSelected(id);
    onSelect?.(id);
  };

  const toggleCollapse = (id: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleVis = (node: OutlineTreeNode) => {
    const hiddenOverride = hiddenMap.get(node.id);
    const currentVisible = hiddenOverride !== undefined ? !hiddenOverride : (node.visible ?? true);
    const nextVisible = !currentVisible;
    setHiddenMap((prev) => {
      const next = new Map(prev);
      next.set(node.id, !nextVisible);
      return next;
    });
    onToggleVisibility?.(node.id, nextVisible);
  };

  const merged = mergeProps({
    themeTarget: themeProps('SectionBlockOutlineTree', { count: nodes.length }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 flex flex-col gap-2.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Section and Block Outline Tree" {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Layers aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Page Outline
          </span>
        </div>
        <button
          type="button"
          onClick={onAddSection}
          className="prism-btn-primary prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
        >
          <Plus aria-hidden="true" className="w-3 h-3" />
          <span>Add Section</span>
        </button>
      </div>

      <div role="tree" aria-label="Page hierarchy" className="flex flex-col gap-1">
        {nodes.map((node, index) => {
          const isExpanded = !collapsed.has(node.id);
          const nodeHiddenOverride = hiddenMap.get(node.id);
          const isVisible =
            nodeHiddenOverride !== undefined ? !nodeHiddenOverride : (node.visible ?? true);
          const hasChildren = Boolean(node.children && node.children.length > 0);
          const isSelected = activeSelected === node.id;

          return (
            <div key={node.id} role="treeitem" aria-expanded={hasChildren ? isExpanded : undefined} aria-selected={isSelected} className="flex flex-col gap-1">
              <div
                className={cx(
                  'prism-well rounded-xl px-2 py-1.5 flex items-center justify-between gap-1.5',
                  isSelected ? 'ring-1 ring-[var(--prism-primary-main)]' : '',
                  !isVisible ? 'opacity-55' : ''
                )}
              >
                <div className="flex items-center gap-1 min-w-0 flex-1">
                  {hasChildren ? (
                    <button
                      type="button"
                      aria-label={isExpanded ? `Collapse ${node.label}` : `Expand ${node.label}`}
                      onClick={() => toggleCollapse(node.id)}
                      className="prism-focus-ring p-0.5 rounded cursor-pointer"
                      style={STYLE_TEXT_SECONDARY}
                    >
                      {isExpanded ? <ChevronDown aria-hidden="true" className="w-3.5 h-3.5" /> : <ChevronRight aria-hidden="true" className="w-3.5 h-3.5" />}
                    </button>
                  ) : (
                    <span className="w-4 shrink-0" aria-hidden="true" />
                  )}
                  <button
                    type="button"
                    onClick={() => handleSelect(node.id)}
                    className="prism-focus-ring text-left truncate text-xs font-medium cursor-pointer flex-1"
                    style={STYLE_TEXT_PRIMARY}
                  >
                    {node.label}
                  </button>
                  <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded prism-crystal" style={STYLE_TEXT_SECONDARY}>
                    {node.kind}
                  </span>
                </div>

                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    disabled={index === 0}
                    aria-label={`Move ${node.label} up`}
                    onClick={() => onReorder?.(node.id, 'up')}
                    className="prism-btn-secondary prism-focus-ring p-1 rounded cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ArrowUp aria-hidden="true" className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    disabled={index === nodes.length - 1}
                    aria-label={`Move ${node.label} down`}
                    onClick={() => onReorder?.(node.id, 'down')}
                    className="prism-btn-secondary prism-focus-ring p-1 rounded cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ArrowDown aria-hidden="true" className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    aria-label={isVisible ? `Hide ${node.label}` : `Show ${node.label}`}
                    aria-pressed={!isVisible}
                    onClick={() => toggleVis(node)}
                    className="prism-btn-secondary prism-focus-ring p-1 rounded cursor-pointer"
                  >
                    {isVisible ? <Eye aria-hidden="true" className="w-3 h-3" /> : <EyeOff aria-hidden="true" className="w-3 h-3" />}
                  </button>
                </div>
              </div>

              {hasChildren && isExpanded ? (
                <div role="group" className="pl-5 flex flex-col gap-1">
                  {node.children?.map((child) => {
                    const childHiddenOverride = hiddenMap.get(child.id);
                    const childVisible =
                      childHiddenOverride !== undefined
                        ? !childHiddenOverride
                        : (child.visible ?? true);
                    const childSelected = activeSelected === child.id;
                    return (
                      <div
                        key={child.id}
                        role="treeitem"
                        aria-selected={childSelected}
                        className={cx(
                          'prism-crystal rounded-lg px-2.5 py-1 flex items-center justify-between gap-2',
                          childSelected ? 'ring-1 ring-[var(--prism-primary-main)]' : '',
                          !childVisible ? 'opacity-55' : ''
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelect(child.id)}
                          className="prism-focus-ring text-left truncate text-xs cursor-pointer flex-1"
                          style={STYLE_TEXT_PRIMARY}
                        >
                          {child.label}
                        </button>
                        <button
                          type="button"
                          aria-label={childVisible ? `Hide ${child.label}` : `Show ${child.label}`}
                          aria-pressed={!childVisible}
                          onClick={() => toggleVis(child)}
                          className="prism-btn-secondary prism-focus-ring p-1 rounded cursor-pointer"
                        >
                          {childVisible ? <Eye aria-hidden="true" className="w-3 h-3" /> : <EyeOff aria-hidden="true" className="w-3 h-3" />}
                        </button>
                      </div>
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

export const SectionBlockOutlineTree = /*#__PURE__*/ memoWithDisplayName(
  SectionBlockOutlineTreeInner,
  'SectionBlockOutlineTree'
);
