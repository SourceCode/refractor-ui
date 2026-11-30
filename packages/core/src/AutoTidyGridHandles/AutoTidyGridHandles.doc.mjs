export const docs = {
  name: 'AutoTidyGridHandles',
  displayName: 'Auto-Tidy Grid Handles',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: [
    'auto-tidy',
    'grid',
    'spacing',
    'handles',
    'multi-select',
    'alignment',
    'canvas',
    'layout',
  ],
  usage: {
    description:
      'Multi-select spacing control bar and optical-glass preview stage that snaps scattered canvas items into an aligned grid with live column count selectors and uniform row/column gap sliders.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `AutoTidyGridHandles` when users multi-select cards, sticky notes, or frames and need one-click grid alignment with live spacing handles.',
      },
      {
        guidance: false,
        description:
          'Do not use `AutoTidyGridHandles` for single-object edge snapping; use `DynamicAlignmentGuides` instead.',
      },
    ],
    accessibility: [
      {
        name: 'Labeled Range Sliders & Polite Announcements',
        criterion: '1.3.1 Info and Relationships & 4.1.3 Status Messages',
        requirement:
          'Pairs Row Gap and Column Gap range sliders with explicit `<label htmlFor>` elements, exposes `aria-pressed` on column presets, and announces tidy actions via `aria-live="polite"`.',
        description:
          'Ensures screen-reader and keyboard users can adjust grid columns and pixel spacing without pointer drag gestures.',
      },
    ],
  },
  props: [
    {
      name: 'items',
      type: 'ReadonlyArray<TidyGridItem>',
      defaultValue: '6 sample canvas cards',
      description: 'Selected canvas items rendered in the tidy preview grid.',
    },
    {
      name: 'columns',
      type: 'number',
      defaultValue: 'undefined',
      description: 'Controlled grid column count (1–6).',
    },
    {
      name: 'defaultColumns',
      type: 'number',
      defaultValue: '3',
      description: 'Initial uncontrolled column count.',
    },
    {
      name: 'rowGap',
      type: 'number',
      defaultValue: 'undefined',
      description: 'Controlled vertical row gap in pixels (4–48).',
    },
    {
      name: 'columnGap',
      type: 'number',
      defaultValue: 'undefined',
      description: 'Controlled horizontal column gap in pixels (4–48).',
    },
    {
      name: 'onTidySnap',
      type: '(result: TidyGridSnapResult) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when the user clicks Tidy Up.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables all sliders, column buttons, and snap controls.',
    },
  ],
  examples: [
    `<AutoTidyGridHandles onTidySnap={(res) => { void res; }} />`,
  ],
};

export default docs;
