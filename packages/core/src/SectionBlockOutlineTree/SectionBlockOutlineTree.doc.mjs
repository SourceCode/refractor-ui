export const docs = {
  name: 'SectionBlockOutlineTree',
  displayName: 'Section & Block Outline Tree',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['outline', 'tree', 'layers', 'sections', 'blocks', 'hierarchy', 'visibility'],
  usage: {
    description:
      'Collapsible hierarchy panel listing Header, Sections, nested Blocks, and Footer with reorder controls, visibility eye toggles, and a `+ Add Section` trigger.',
    bestPractices: [
      { guidance: true, description: 'Sync `selectedId` with the active canvas block so clicking in the outline highlights the canvas element.' },
      { guidance: false, description: 'Allow deleting required structural landmarks like Header or Footer without confirmation.' },
    ],
    accessibility: [
      {
        name: 'WAI-ARIA Tree Hierarchy & Labeled Actions',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `role="tree"`, `role="treeitem"`, `aria-expanded`, and explicit labels for collapse, reorder, and hide/show buttons.',
        description: 'Enables screen-reader users to inspect and manipulate the page structure cleanly.',
      },
    ],
  },
  props: [
    { name: 'nodes', type: 'ReadonlyArray<OutlineTreeNode>', defaultValue: 'default outline', description: 'Page outline nodes.' },
    { name: 'selectedId', type: 'string', defaultValue: 'undefined', description: 'Controlled active node ID.' },
    { name: 'onSelect', type: '(nodeId: string) => void', defaultValue: 'undefined', description: 'Fired when a node is selected.' },
    { name: 'onToggleVisibility', type: '(nodeId: string, nextVisible: boolean) => void', defaultValue: 'undefined', description: 'Fired when visibility eye is toggled.' },
    { name: 'onReorder', type: "(nodeId: string, direction: 'up' | 'down') => void", defaultValue: 'undefined', description: 'Fired when a section is moved up or down.' },
    { name: 'onAddSection', type: '() => void', defaultValue: 'undefined', description: 'Fired when Add Section is clicked.' },
  ],
};

export default docs;
