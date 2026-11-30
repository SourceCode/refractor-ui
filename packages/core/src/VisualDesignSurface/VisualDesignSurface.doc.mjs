export const docs = {
  name: 'VisualDesignSurface',
  displayName: 'Visual Design Surface (Snap Grid & Adorners)',
  group: 'Visual Form Designers & Component Configuration',
  category: 'visual-form-designers',
  keywords: ['designer', 'wysiwyg', 'snap-grid', 'adorners', 'resize-handles', 'marquee', 'canvas'],
  usage: {
    description:
      'WYSIWYG visual layout canvas featuring a dotted alignment grid, 8-point bounding-box resize adorners, Shift+click multi-selection, and smart alignment snap-lines.',
    bestPractices: [
      { guidance: true, description: 'Pair with `ComponentToolboxPalette` on the left, `ObjectPropertyGrid` on the right, and `ComponentTrayShelf` along the bottom.' },
      { guidance: false, description: 'Keep `gridSizePx` at 8px or 16px so dotted grids stay crisp without visual noise.' },
    ],
    accessibility: [
      {
        name: 'Focusable Canvas Controls & Selection State',
        criterion: '2.1.1 Keyboard',
        requirement: 'Renders each canvas node as a focusable button with `aria-pressed` and marks decorative resize handles `aria-hidden="true"`.',
        description: 'Enables keyboard selection of visual designer controls.',
      },
    ],
  },
  props: [
    { name: 'nodes', type: 'ReadonlyArray<DesignSurfaceNode>', defaultValue: 'required', description: 'Positioned controls rendered on the canvas.' },
    { name: 'gridSizePx', type: 'number', defaultValue: '16', description: 'Dotted snap-grid pitch in pixels.' },
    { name: 'showSnapLines', type: 'boolean', defaultValue: 'true', description: 'Displays smart X/Y alignment snap-lines.' },
    { name: 'onSelectionChange', type: '(ids: string[]) => void', defaultValue: 'undefined', description: 'Fired when active node selection changes.' },
  ],
};
