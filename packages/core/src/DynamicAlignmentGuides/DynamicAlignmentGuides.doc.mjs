export const docs = {
  name: 'DynamicAlignmentGuides',
  displayName: 'Dynamic Alignment Guides',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['alignment', 'guides', 'snap', 'distance', 'gap', 'canvas', 'hairline', 'spatial'],
  usage: {
    description:
      'Live hairline alignment indicator overlay and pixel-gap badge stage that computes edge alignment lines and inter-object spacing in real time as canvas objects are selected and nudged.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `DynamicAlignmentGuides` in spatial canvas editors to show instant snapping hairlines and pixel-gap badges between nearby elements.',
      },
      {
        guidance: false,
        description:
          'Do not use `DynamicAlignmentGuides` for multi-select batch layout tidying; pair with `AutoTidyGridHandles` instead.',
      },
    ],
    accessibility: [
      {
        name: 'Keyboard Nudge Parity & Polite Guide Status',
        criterion: '2.1.1 Keyboard & 4.1.3 Status Messages',
        requirement:
          'Supports IME-safe Arrow-key nudging on focused canvas objects plus explicit directional nudge buttons and an `aria-live="polite"` guide counter.',
        description:
          'Allows keyboard users to align objects precisely and hear active guide and gap counts without visual pointer dragging.',
      },
    ],
  },
  props: [
    {
      name: 'objects',
      type: 'ReadonlyArray<AlignmentCanvasObject>',
      defaultValue: '3 aligned sample objects',
      description: 'Positioned canvas objects evaluated for edge guides and gaps.',
    },
    {
      name: 'activeObjectId',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Controlled active object identifier.',
    },
    {
      name: 'tolerancePx',
      type: 'number',
      defaultValue: '4',
      description: 'Pixel tolerance within which alignment hairlines appear.',
    },
    {
      name: 'showGapBadges',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Whether to display pixel-gap badges between neighboring objects.',
    },
    {
      name: 'onNudge',
      type: '(updated: AlignmentCanvasObject) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked whenever the active object is nudged.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables object selection and directional nudging.',
    },
  ],
  examples: [
    `<DynamicAlignmentGuides onNudge={(obj) => { void obj; }} />`,
  ],
};

export default docs;
