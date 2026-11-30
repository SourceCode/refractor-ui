export const docs = {
  name: 'CanvasMinimapNavigator',
  displayName: 'Canvas Minimap Navigator',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['canvas', 'minimap', 'radar', 'navigator', 'pan', 'viewport', 'birdseye'],
  usage: {
    description:
      'Collapsible corner bird’s-eye radar displaying board items and an active viewport rectangle with click-to-pan navigation and quick recenter control.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Bind `viewport` and `onViewportChange` to your canvas camera store so radar clicks smoothly pan the main board.',
      },
      {
        guidance: false,
        description: 'Do not render hundreds of microscopic dots; aggregate into frames or high-level item bounds.',
      },
    ],
    accessibility: [
      {
        name: 'Interactive Radar & Polite Pan Status',
        criterion: '2.1.1 Keyboard & 4.1.3 Status Messages',
        requirement: 'Exposes collapse toggle with `aria-expanded`, clickable radar button, and `aria-live="polite"` coordinate status.',
        description: 'Ensures keyboard and assistive technology users can collapse, recenter, and read viewport coordinates.',
      },
    ],
  },
  props: [
    { name: 'items', type: 'ReadonlyArray<MinimapBoardItem>', defaultValue: 'DEFAULT_ITEMS', description: 'Board item bounds rendered on the radar.' },
    { name: 'viewport', type: 'MinimapViewport', defaultValue: 'undefined', description: 'Controlled viewport rectangle in percentage coordinates.' },
    { name: 'defaultViewport', type: 'MinimapViewport', defaultValue: '{ x: 42, y: 40, width: 34, height: 30 }', description: 'Initial uncontrolled viewport rectangle.' },
    { name: 'onViewportChange', type: '(viewport: MinimapViewport) => void', defaultValue: 'undefined', description: 'Callback fired when viewport pans.' },
    { name: 'collapsed', type: 'boolean', defaultValue: 'undefined', description: 'Controlled collapsed state.' },
    { name: 'defaultCollapsed', type: 'boolean', defaultValue: 'false', description: 'Initial uncontrolled collapsed state.' },
    { name: 'onCollapsedChange', type: '(collapsed: boolean) => void', defaultValue: 'undefined', description: 'Callback fired when collapse state changes.' },
    { name: 'title', type: 'string', defaultValue: "'Board Minimap'", description: 'Header label for the minimap region.' },
  ],
  examples: [
    `<CanvasMinimapNavigator onViewportChange={(vp) => console.warn(vp)} />`,
  ],
};

export default docs;
