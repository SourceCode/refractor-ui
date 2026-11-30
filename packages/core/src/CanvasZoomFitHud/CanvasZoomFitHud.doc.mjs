export const docs = {
  name: 'CanvasZoomFitHud',
  displayName: 'Canvas Zoom & Fit HUD',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['canvas', 'zoom', 'fit', 'hud', 'viewport', 'scale', 'selection'],
  usage: {
    description:
      'Compact optical glass HUD pill showing live zoom percentage alongside Zoom In, Zoom Out, Reset 100%, Fit All, and Zoom to Selection actions.',
    bestPractices: [
      { guidance: true, description: 'Anchor to the bottom-right corner alongside `CanvasMinimapNavigator`.' },
      { guidance: false, description: 'Do not allow zoom percentages outside `minZoom`..`maxZoom`.' },
    ],
    accessibility: [
      {
        name: 'Toolbar & Disabled Boundary States',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `role="toolbar"` with labeled icon buttons and disables Zoom In/Out at limits and Selection when nothing is selected.',
        description: 'Provides clear affordances for keyboard and screen-reader users.',
      },
    ],
  },
  props: [
    { name: 'zoom', type: 'number', defaultValue: 'undefined', description: 'Controlled zoom percentage.' },
    { name: 'defaultZoom', type: 'number', defaultValue: '100', description: 'Initial uncontrolled zoom percentage.' },
    { name: 'minZoom', type: 'number', defaultValue: '10', description: 'Minimum allowed zoom percentage.' },
    { name: 'maxZoom', type: 'number', defaultValue: '400', description: 'Maximum allowed zoom percentage.' },
    { name: 'step', type: 'number', defaultValue: '10', description: 'Zoom step increment.' },
    { name: 'hasSelection', type: 'boolean', defaultValue: 'true', description: 'Enables the Zoom to Selection action.' },
    { name: 'onZoomChange', type: '(zoom: number) => void', defaultValue: 'undefined', description: 'Fired when zoom percentage changes.' },
    { name: 'onFitAll', type: '() => void', defaultValue: 'undefined', description: 'Fired when Fit All is clicked.' },
    { name: 'onZoomToSelection', type: '() => void', defaultValue: 'undefined', description: 'Fired when Zoom to Selection is clicked.' },
  ],
  examples: [`<CanvasZoomFitHud defaultZoom={100} onFitAll={() => console.warn('fit')} />`],
};

export default docs;
