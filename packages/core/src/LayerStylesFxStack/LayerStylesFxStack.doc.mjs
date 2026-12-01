export const docs = {
  name: 'LayerStylesFxStack',
  displayName: 'Layer Styles FX Stack',
  group: 'Selection, Vector & Masking',
  category: 'selection-vector-masking',
  keywords: ['layer-styles', 'fx', 'bevel', 'emboss', 'stroke', 'inner-glow', 'outer-glow', 'drop-shadow', 'gradient', 'blend-mode'],
  usage: {
    description:
      'Checkbox-driven layer FX stack for live Bevel & Emboss, Stroke, Inner Glow, Outer Glow, Drop Shadow, and Gradient Overlay effects with per-effect enable, angle, opacity, and blend-mode controls.',
    bestPractices: [
      { guidance: true, description: 'Select any effect row to inspect and adjust its angle, opacity, and blend mode without toggling it off.' },
    ],
    accessibility: [
      {
        name: 'Explicit Per-Effect Checkboxes',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Each FX checkbox and inspect trigger has a unique aria-label naming the effect',
        description: 'Screen-reader users can toggle and configure individual layer styles unambiguously.',
      },
    ],
  },
  props: [
    { name: 'defaultEffects', type: 'ReadonlyArray<LayerFxItem>', defaultValue: '6 standard FX layers', description: 'Initial list of layer effects and their parameters.' },
    { name: 'onChange', type: '(effects: ReadonlyArray<LayerFxItem>) => void', defaultValue: 'undefined', description: 'Callback invoked with the updated effects stack.' },
  ],
  examples: [`<LayerStylesFxStack />`],
};
