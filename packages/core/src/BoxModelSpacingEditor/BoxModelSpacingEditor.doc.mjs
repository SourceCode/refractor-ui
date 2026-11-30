export const docs = {
  name: 'BoxModelSpacingEditor',
  displayName: 'Box Model Spacing Editor',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['box-model', 'margin', 'padding', 'spacing', 'css', 'layout', 'inspector'],
  usage: {
    description:
      'Concentric margin and padding editor for top, right, bottom, and left spacing with independent linked/split side locks for margin and padding.',
    bestPractices: [
      { guidance: true, description: 'Use linked mode by default for symmetric rhythm and allow unlinking individual sides for asymmetric layouts.' },
      { guidance: false, description: 'Allow negative or unbounded spacing values without clamping.' },
    ],
    accessibility: [
      {
        name: 'Labeled Directional Numeric Inputs',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Each input carries an explicit `aria-label` (`margin top`, `padding left`, etc.) and lock toggles expose `aria-pressed`.',
        description: 'Ensures full keyboard and screen-reader control of every box-model side.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'BoxModelSpacing', defaultValue: 'undefined', description: 'Controlled margin and padding values.' },
    { name: 'defaultValue', type: 'BoxModelSpacing', defaultValue: '{ margin: 16, padding: 24 }', description: 'Initial spacing when uncontrolled.' },
    { name: 'onChange', type: '(next: BoxModelSpacing) => void', defaultValue: 'undefined', description: 'Fired when any margin or padding side updates.' },
    { name: 'maxPx', type: 'number', defaultValue: '160', description: 'Maximum allowed spacing in pixels.' },
  ],
};

export default docs;
