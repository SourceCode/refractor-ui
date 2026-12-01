export const docs = {
  name: 'SelectionModeBooleanBar',
  displayName: 'Selection Mode Boolean Bar',
  group: 'Selection, Vector & Masking',
  category: 'selection-vector-masking',
  keywords: ['selection', 'boolean', 'marquee', 'feather', 'anti-alias', 'tolerance', 'mask'],
  usage: {
    description:
      '4-icon boolean selection mode toggle (new, add, subtract, intersect) paired with Feather radius (px), Anti-Alias checkbox, and Tolerance (0-255) controls.',
    bestPractices: [
      { guidance: true, description: 'Clamp feather and tolerance values to valid raster ranges to prevent invalid selection masks.' },
    ],
    accessibility: [
      {
        name: 'Pressed State Semantics',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Each boolean mode button exposes aria-pressed and an explicit aria-label',
        description: 'Assistive technologies announce which selection boolean operator is currently active.',
      },
    ],
  },
  props: [
    { name: 'defaultValue', type: 'Partial<SelectionModeBooleanState>', defaultValue: '{ mode: "new", featherPx: 0, antiAlias: true, tolerance: 32 }', description: 'Initial selection mode and raster options.' },
    { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables all toolbar controls.' },
    { name: 'onChange', type: '(state: SelectionModeBooleanState) => void', defaultValue: 'undefined', description: 'Callback invoked whenever any selection parameter changes.' },
  ],
  examples: [`<SelectionModeBooleanBar />`],
};
