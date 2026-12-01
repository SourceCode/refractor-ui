export const docs = {
  name: 'ObjectFormattingBar',
  displayName: 'Object Formatting Bar',
  group: 'Dynamic Tool & Contextual Configuration',
  category: 'tool-configuration',
  keywords: ['object', 'formatting', 'ribbon', 'vector', 'diagram', 'font', 'stroke', 'opacity', 'presets'],
  usage: {
    description:
      'Single-row vector and diagram styling ribbon with font family selector, font size input, text alignment buttons, fill and border tone swatches, line weight input, opacity slider, and quick-style presets.',
    bestPractices: [
      { guidance: true, description: 'Use quick-style presets to keep diagram nodes visually consistent across large canvases.' },
    ],
    accessibility: [
      {
        name: 'Grouped Formatting Controls',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Alignment, fill/border tone swatches, and presets are grouped with role="group" and descriptive aria-labels',
        description: 'Keyboard users can navigate styling controls logically without ambiguity.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'ObjectFormattingValue', defaultValue: 'undefined', description: 'Controlled formatting state.' },
    { name: 'defaultValue', type: 'Partial<ObjectFormattingValue>', defaultValue: 'DEFAULT_OBJECT_FORMATTING', description: 'Initial uncontrolled formatting state.' },
    { name: 'onChange', type: '(next: ObjectFormattingValue) => void', defaultValue: 'undefined', description: 'Fired when any formatting property changes.' },
    { name: 'onPresetApply', type: '(presetId: ObjectStylePresetId, next: ObjectFormattingValue) => void', defaultValue: 'undefined', description: 'Fired when a quick-style preset is applied.' },
  ],
  examples: [`<ObjectFormattingBar />`],
};
