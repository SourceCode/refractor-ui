export const docs = {
  name: 'CanvasGridSnapPopover',
  displayName: 'Canvas Grid & Snap Popover',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['grid', 'snap', 'dots', 'lines', 'isometric', 'alignment', 'guides', 'popover'],
  usage: {
    description:
      'Optical glass settings popover switching canvas background grid style (`dots`, `lines`, `isometric`, `blank`) and toggling Snap to Grid and Alignment Guides.',
    bestPractices: [
      { guidance: true, description: 'Persist user grid preferences per board or workspace.' },
      { guidance: false, description: 'Do not disable alignment guides automatically when switching to `blank` grid style.' },
    ],
    accessibility: [
      {
        name: 'Radio Group & Switch Semantics',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `role="radiogroup"` / `role="radio"` for grid styles and `role="switch"` with `aria-checked` for snap and alignment toggles.',
        description: 'Ensures all grid settings are keyboard-operable and clearly announced.',
      },
    ],
  },
  props: [
    { name: 'config', type: 'CanvasGridSnapConfig', defaultValue: 'undefined', description: 'Controlled grid and snap configuration.' },
    { name: 'defaultConfig', type: 'CanvasGridSnapConfig', defaultValue: "{ gridStyle: 'dots', snapToGrid: true, alignmentGuides: true }", description: 'Initial uncontrolled configuration.' },
    { name: 'onConfigChange', type: '(config: CanvasGridSnapConfig) => void', defaultValue: 'undefined', description: 'Fired when any grid/snap option changes.' },
    { name: 'open', type: 'boolean', defaultValue: 'undefined', description: 'Controlled popover open state.' },
    { name: 'defaultOpen', type: 'boolean', defaultValue: 'true', description: 'Initial uncontrolled open state.' },
    { name: 'onOpenChange', type: '(open: boolean) => void', defaultValue: 'undefined', description: 'Fired when popover opens or closes.' },
  ],
  examples: [`<CanvasGridSnapPopover onConfigChange={(cfg) => console.warn(cfg)} />`],
};

export default docs;
