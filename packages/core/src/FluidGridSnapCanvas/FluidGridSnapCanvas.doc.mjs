export const docs = {
  name: 'FluidGridSnapCanvas',
  displayName: 'Fluid Grid Snap Canvas',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['grid', 'snap', 'canvas', 'columns', 'layout', 'page-builder', 'fluid'],
  usage: {
    description:
      'Toggleable multi-column background grid overlaid on live editable content blocks with 12/16/24 column count selector, grid visibility toggle, and magnetic snap control.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use inside visual page builders to give editors real-time column alignment feedback without obstructing block interaction.',
      },
      {
        guidance: false,
        description:
          'Hardcode pixel widths on child blocks; express placements via column start and span.',
      },
    ],
    accessibility: [
      {
        name: 'Pressed Toggle Controls & Decorative Grid Overlay',
        criterion: '4.1.2 Name, Role, Value',
        requirement:
          'Column count, Grid visibility, and Snap buttons expose `aria-pressed`, while the visual column guide overlay is marked `aria-hidden="true"`.',
        description: 'Keeps screen-reader navigation focused on editable blocks and controls.',
      },
    ],
  },
  props: [
    { name: 'columns', type: '12 | 16 | 24', defaultValue: '12', description: 'Controlled column count.' },
    { name: 'defaultColumns', type: '12 | 16 | 24', defaultValue: '12', description: 'Initial column count.' },
    { name: 'onColumnsChange', type: '(columns: 12 | 16 | 24) => void', defaultValue: 'undefined', description: 'Fired when column count changes.' },
    { name: 'showGrid', type: 'boolean', defaultValue: 'true', description: 'Controlled grid guide visibility.' },
    { name: 'snapEnabled', type: 'boolean', defaultValue: 'true', description: 'Controlled snap-to-grid toggle.' },
    { name: 'blocks', type: 'ReadonlyArray<FluidGridBlock>', defaultValue: 'default blocks', description: 'Editable blocks rendered on the grid.' },
    { name: 'onSelectBlock', type: '(blockId: string) => void', defaultValue: 'undefined', description: 'Fired when a block is selected.' },
  ],
};

export default docs;
