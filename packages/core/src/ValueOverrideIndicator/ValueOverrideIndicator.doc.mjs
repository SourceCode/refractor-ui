export const docs = {
  name: 'ValueOverrideIndicator',
  displayName: 'Inherited vs. Overridden Value Indicator',
  group: 'Property Inspectors & Type Editors',
  category: 'property-inspectors-editors',
  keywords: ['inherited', 'overridden', 'reset', 'default', 'gutter-dot', 'settings'],
  usage: {
    description:
      'Visual settings row distinguishing locally overridden parameters (bold label + luminous primary gutter dot + one-click `Reset to Default`) from inherited default values.',
    bestPractices: [
      { guidance: true, description: 'Pass both `defaultValue` and `value` so override detection updates automatically as users edit.' },
      { guidance: false, description: 'Never rely on color alone; the explicit `(Overridden)` / `(Inherited)` text badge ensures WCAG 1.4.1 compliance.' },
    ],
    accessibility: [
      {
        name: 'Non-Color Override State & Descriptive Reset Action',
        criterion: '1.4.1 Use of Color',
        requirement: 'Pairs bold typography, textual `(Overridden)` badge, and `aria-label="Reset <label> to default"`.',
        description: 'Clearly communicates inheritance state to all users.',
      },
    ],
  },
  props: [
    { name: 'label', type: 'string', defaultValue: 'required', description: 'Parameter label.' },
    { name: 'defaultValue', type: 'string', defaultValue: 'required', description: 'Inherited default value.' },
    { name: 'value', type: 'string', defaultValue: 'required', description: 'Current value.' },
    { name: 'onReset', type: '() => void', defaultValue: 'undefined', description: 'One-click reset handler.' },
  ],
};
