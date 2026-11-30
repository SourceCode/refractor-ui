export const docs = {
  name: 'FreehandSmartDrawBar',
  displayName: 'Freehand & Smart-Draw Bar',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['freehand', 'pen', 'highlighter', 'eraser', 'stroke', 'opacity', 'smart-shape', 'draw'],
  usage: {
    description:
      'Contextual optical glass drawing toolbar offering Pen, Highlighter, and Eraser tools, stroke width and opacity sliders, and a Smart-Shape auto-recognition switch.',
    bestPractices: [
      { guidance: true, description: 'Reveal this contextual bar whenever the user activates the Pen tool in `FloatingCreationDock`.' },
      { guidance: false, description: 'Do not reset stroke width when switching between Pen and Highlighter unless explicitly desired.' },
    ],
    accessibility: [
      {
        name: 'Toolbar, Radio Tools & Labeled Range Sliders',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `role="radiogroup"` for drawing tools, accessible range inputs for Width/Opacity, and `role="switch"` for Smart-Shape.',
        description: 'Ensures full keyboard control over every freehand drawing parameter.',
      },
    ],
  },
  props: [
    { name: 'config', type: 'FreehandDrawConfig', defaultValue: 'undefined', description: 'Controlled drawing configuration.' },
    { name: 'defaultConfig', type: 'FreehandDrawConfig', defaultValue: "{ tool: 'pen', strokeWidth: 3, opacity: 90, smartShape: true }", description: 'Initial uncontrolled configuration.' },
    { name: 'onConfigChange', type: '(config: FreehandDrawConfig) => void', defaultValue: 'undefined', description: 'Fired when any drawing parameter changes.' },
  ],
  examples: [`<FreehandSmartDrawBar onConfigChange={(cfg) => console.warn(cfg)} />`],
};

export default docs;
