export const docs = {
  name: 'ShapeLibraryStencilManager',
  displayName: 'Shape Library & Stencil Manager',
  group: 'Diagramming, Shapes & Smart Containers',
  category: 'diagramming-shapes',
  keywords: ['stencil', 'shape-library', 'flowchart', 'uml', 'erd', 'bpmn', 'cloud', 'wireframes', 'diagram'],
  usage: {
    description:
      'Searchable left-hand stencil drawer organizing Flowchart, UML, ERD, BPMN, Cloud Architecture, and Wireframes packs with pin/hide checkboxes and click-to-insert shapes.',
    bestPractices: [
      { guidance: true, description: 'Pin only the libraries relevant to the active diagram type while keeping global search available across all packs.' },
    ],
    accessibility: [
      {
        name: 'Accessible Library Pinning & Search',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Search input, clear button, and each pack checkbox carry explicit aria-labels',
        description: 'Users can filter and insert diagram stencils quickly using keyboard navigation.',
      },
    ],
  },
  props: [
    { name: 'defaultPacks', type: 'ReadonlyArray<StencilShapePack>', defaultValue: '6 standard packs', description: 'Stencil library packs and their shapes.' },
    { name: 'onTogglePack', type: '(packId: string, pinned: boolean) => void', defaultValue: 'undefined', description: 'Callback fired when a library pack is pinned or hidden.' },
    { name: 'onInsertStencil', type: '(item: StencilShapeItem) => void', defaultValue: 'undefined', description: 'Callback fired when a stencil item is clicked.' },
  ],
  examples: [`<ShapeLibraryStencilManager />`],
};
