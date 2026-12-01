export const docs = {
  name: 'SpriteSheetPreviewer',
  displayName: 'Sprite Sheet Previewer',
  group: 'Frame Animation, History & Automation',
  category: 'frame-animation-automation',
  keywords: ['sprite', 'sheet', 'atlas', 'fps', 'preview', 'grid', 'slicing', 'packing', 'animation'],
  usage: {
    description:
      'Live mini-viewport playing tagged frame ranges (Idle, Walk, Attack) at target FPS (1-60) with play/pause, frame-grid slicing (columns x rows), and export-packing settings (strip, grid, pot-atlas).',
    bestPractices: [
      {
        guidance: true,
        description:
          'Reset the active preview frame to the start of the newly selected tag range whenever the user switches tags.',
      },
    ],
    accessibility: [
      {
        name: 'Grouped Tag and Packing Controls',
        criterion: '4.1.2 Name, Role, Value',
        requirement:
          'Animation tags and export packing modes use role="group" with aria-pressed toggle buttons and explicit labels on numeric slicing inputs.',
        description:
          'Keyboard users can switch sprite loops, tune playback FPS, and configure atlas packing without ambiguity.',
      },
    ],
  },
  props: [
    {
      name: 'tags',
      type: 'ReadonlyArray<SpriteTagRange>',
      defaultValue: 'Idle, Walk, Attack',
      description: 'Named frame ranges available for playback.',
    },
    {
      name: 'defaultTag',
      type: 'string',
      defaultValue: "'Idle'",
      description: 'Initial selected animation tag.',
    },
    {
      name: 'defaultFps',
      type: 'number',
      defaultValue: '12',
      description: 'Initial playback speed in frames per second (1-60).',
    },
    {
      name: 'defaultColumns',
      type: 'number',
      defaultValue: '4',
      description: 'Initial sprite sheet grid columns.',
    },
    {
      name: 'defaultRows',
      type: 'number',
      defaultValue: '4',
      description: 'Initial sprite sheet grid rows.',
    },
    {
      name: 'defaultPacking',
      type: 'SpritePackingMode',
      defaultValue: "'grid'",
      description: 'Initial export packing layout (strip, grid, pot-atlas).',
    },
    {
      name: 'onConfigChange',
      type: '(config: SpriteSheetConfig) => void',
      defaultValue: 'undefined',
      description: 'Callback fired when any previewer configuration changes.',
    },
    {
      name: 'onExport',
      type: '(config: SpriteSheetConfig) => void',
      defaultValue: 'undefined',
      description: 'Optional callback invoked when the Export button is clicked.',
    },
  ],
  examples: [`<SpriteSheetPreviewer />`],
};
