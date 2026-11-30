'use client';

import { useCallback } from 'react';
import { GitBranch, Plus } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface MindMapNodeItem {
  id: string;
  label: string;
  children: ReadonlyArray<MindMapNodeItem>;
}

export interface MindMapBranchNodeProps extends BaseProps<HTMLDivElement> {
  /** Controlled root node of the mind map branch. */
  rootNode?: MindMapNodeItem;
  /** Initial uncontrolled root node. */
  defaultRootNode?: MindMapNodeItem;
  /** Fired whenever a child or sibling branch is spawned. */
  onTreeChange?: (nextRoot: MindMapNodeItem) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('mind-map-branch-node');

const DEFAULT_ROOT: MindMapNodeItem = {
  id: 'root',
  label: 'Q4 Launch Plan',
  children: [
    { id: 'branch-1', label: 'Design System', children: [] },
    { id: 'branch-2', label: 'Multiplayer Sync', children: [] },
  ],
};

function MindMapBranchNodeInner({
  rootNode,
  defaultRootNode = DEFAULT_ROOT,
  onTreeChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: MindMapBranchNodeProps) {
  const override = useComponentOverride('MindMapBranchNode');
  const [tree, setTree] = useControllableState<MindMapNodeItem>({
    value: rootNode,
    defaultValue: defaultRootNode,
    onChange: onTreeChange,
  });

  const handleAddChildToRoot = useCallback(() => {
    const nextIdx = tree.children.length + 1;
    const nextRoot: MindMapNodeItem = {
      ...tree,
      children: [
        ...tree.children,
        { id: `branch-${nextIdx}-${Date.now()}`, label: `Branch ${nextIdx}`, children: [] },
      ],
    };
    setTree(nextRoot);
  }, [setTree, tree]);

  const handleAddSubChild = useCallback(
    (parentId: string) => {
      const nextRoot: MindMapNodeItem = {
        ...tree,
        children: tree.children.map((branch) => {
          if (branch.id !== parentId) return branch;
          const subIdx = branch.children.length + 1;
          return {
            ...branch,
            children: [
              ...branch.children,
              { id: `${parentId}-sub-${subIdx}`, label: `Sub-idea ${subIdx}`, children: [] },
            ],
          };
        }),
      };
      setTree(nextRoot);
    },
    [setTree, tree]
  );

  const handleAddSiblingAfter = useCallback(
    (siblingId: string) => {
      const idx = tree.children.findIndex((b) => b.id === siblingId);
      if (idx === -1) return;
      const nextChildren = [...tree.children];
      nextChildren.splice(idx + 1, 0, {
        id: `sibling-${tree.children.length + 1}`,
        label: `Sibling ${tree.children.length + 1}`,
        children: [],
      });
      setTree({ ...tree, children: nextChildren });
    },
    [setTree, tree]
  );

  const merged = mergeProps({
    themeTarget: themeProps('MindMapBranchNode', {
      branches: tree.children.length,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full max-w-2xl min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="tree" aria-label={`Mind map: ${tree.label}`} {...rest} {...merged}>
      {/* Root Hub Node */}
      <div
        role="treeitem"
        aria-selected={true}
        aria-expanded={true}
        className="prism-crystal rounded-xl px-3.5 py-2.5 border flex items-center gap-2 shrink-0"
        style={{ borderColor: 'var(--prism-primary-main)' }}
      >
        <GitBranch aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_PRIMARY_MAIN} />
        <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
          {tree.label}
        </span>
        <button
          type="button"
          aria-label={`Add child branch to ${tree.label}`}
          onClick={handleAddChildToRoot}
          className="prism-focus-ring prism-btn-primary h-6 w-6 rounded-full inline-flex items-center justify-center cursor-pointer shrink-0"
        >
          <Plus aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Auto-layout Child Branches */}
      <div className="flex flex-col gap-2 flex-1 min-w-0" role="group">
        {tree.children.map((branch) => (
          <div key={branch.id} className="flex flex-wrap items-center gap-2 min-w-0">
            <div
              role="treeitem"
              aria-selected={false}
              className="prism-well rounded-xl px-3 py-1.5 border inline-flex items-center gap-2 min-w-0"
              style={STYLE_BORDER_DIVIDER}
            >
              <span className="text-xs font-medium truncate" style={STYLE_TEXT_PRIMARY}>
                {branch.label}
              </span>

              <button
                type="button"
                aria-label={`Add sibling after ${branch.label}`}
                title="Add sibling branch"
                onClick={() => handleAddSiblingAfter(branch.id)}
                className="prism-focus-ring prism-slab h-5 px-1.5 rounded-full text-[10px] font-mono inline-flex items-center gap-0.5 border cursor-pointer"
                style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_SECONDARY }}
              >
                <Plus aria-hidden="true" className="w-2.5 h-2.5" />
                Sib
              </button>

              <button
                type="button"
                aria-label={`Add child to ${branch.label}`}
                title="Add child branch"
                onClick={() => handleAddSubChild(branch.id)}
                className="prism-focus-ring prism-slab h-5 w-5 rounded-full inline-flex items-center justify-center border cursor-pointer"
                style={{ borderColor: 'var(--prism-primary-main)', ...STYLE_PRIMARY_MAIN }}
              >
                <Plus aria-hidden="true" className="w-3 h-3" />
              </button>
            </div>

            {branch.children.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5" role="group">
                {branch.children.map((sub) => (
                  <span
                    key={sub.id}
                    role="treeitem"
                    aria-selected={false}
                    className="prism-well px-2 py-1 rounded-lg text-[11px] border"
                    style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_SECONDARY }}
                  >
                    {sub.label}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export const MindMapBranchNode = /*#__PURE__*/ memoWithDisplayName(
  MindMapBranchNodeInner,
  'MindMapBranchNode'
);
