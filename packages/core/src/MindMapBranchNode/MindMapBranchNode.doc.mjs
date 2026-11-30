export const docs = {
  name: 'MindMapBranchNode',
  displayName: 'Mind-Map Branch Node',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['mind-map', 'branch', 'node', 'tree', 'auto-layout', 'sibling', 'child', 'canvas'],
  usage: {
    description:
      'Auto-layout mind-map hub and branch nodes with directional `+` triggers for spawning child branches and sibling nodes cleanly in place.',
    bestPractices: [
      { guidance: true, description: 'Use directional child and sibling `+` triggers so facilitators can map ideas rapidly without manual positioning.' },
      { guidance: false, description: 'Do not mutate the tree prop in place; return an immutable updated tree via `onTreeChange`.' },
    ],
    accessibility: [
      {
        name: 'ARIA Tree Structure & Labeled Branch Triggers',
        criterion: '1.3.1 Info and Relationships & 4.1.2 Name, Role, Value',
        requirement: 'Uses `role="tree"`, `role="treeitem"`, and `role="group"` with explicit labels on every add-child and add-sibling button.',
        description: 'Allows screen-reader users to understand hierarchy depth and spawn branches cleanly.',
      },
    ],
  },
  props: [
    { name: 'rootNode', type: 'MindMapNodeItem', defaultValue: 'undefined', description: 'Controlled root node tree.' },
    { name: 'defaultRootNode', type: 'MindMapNodeItem', defaultValue: 'DEFAULT_ROOT', description: 'Initial uncontrolled root node tree.' },
    { name: 'onTreeChange', type: '(nextRoot: MindMapNodeItem) => void', defaultValue: 'undefined', description: 'Fired when a child or sibling node is added.' },
  ],
  examples: [`<MindMapBranchNode onTreeChange={(root) => console.warn(root.children.length)} />`],
};

export default docs;
