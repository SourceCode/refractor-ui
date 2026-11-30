export const docs = {
  name: 'FloatingCreationDock',
  displayName: 'Floating Creation Dock',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['dock', 'toolbar', 'creation', 'tools', 'sticky', 'shape', 'connector', 'pen', 'frame'],
  usage: {
    description:
      'Slim vertical or horizontal optical glass rail housing the 9 core spatial creation tools (`Select`, `Sticky Note`, `Shape`, `Connector`, `Pen`, `Text`, `Frame`, `Comment`, `Templates`) with shortcut cues.',
    bestPractices: [
      { guidance: true, description: 'Dock along the left edge of the canvas with `orientation="vertical"` on desktop and switch to `horizontal` on compact screens.' },
      { guidance: false, description: 'Do not overload the core creation rail with secondary settings; use contextual popovers.' },
    ],
    accessibility: [
      {
        name: 'Oriented Toolbar & Pressed Tool State',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Exposes `role="toolbar"`, `aria-orientation`, descriptive `aria-label` with shortcut hints, and `aria-pressed` on each tool.',
        description: 'Ensures keyboard and screen-reader users know which spatial tool is currently active.',
      },
    ],
  },
  props: [
    { name: 'activeTool', type: 'CreationToolId', defaultValue: 'undefined', description: 'Controlled active tool ID.' },
    { name: 'defaultActiveTool', type: 'CreationToolId', defaultValue: "'select'", description: 'Initial uncontrolled active tool ID.' },
    { name: 'onToolSelect', type: '(tool: CreationToolId) => void', defaultValue: 'undefined', description: 'Fired when a tool is selected.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: 'Rail layout orientation.' },
  ],
  examples: [`<FloatingCreationDock onToolSelect={(tool) => console.warn(tool)} />`],
};

export default docs;
