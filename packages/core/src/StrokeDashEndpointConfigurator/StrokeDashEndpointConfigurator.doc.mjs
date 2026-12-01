export const docs = {
  name: 'StrokeDashEndpointConfigurator',
  displayName: 'Stroke, Dash & Endpoint Configurator',
  group: 'Selection, Vector & Masking',
  category: 'selection-vector-masking',
  keywords: ['stroke', 'dash', 'cap', 'join', 'miter', 'bevel', 'arrowhead', 'endpoint', 'vector'],
  usage: {
    description:
      'Vector stroke panel configuring line weight, cap style (butt, round, square), corner joins (miter, bevel, round), custom dash/gap pattern, and independent start/end arrowheads with a live SVG preview.',
    bestPractices: [
      { guidance: true, description: 'Use comma- or space-separated numbers for dash/gap patterns (e.g. "8, 4") for predictable SVG stroke-dasharray output.' },
    ],
    accessibility: [
      {
        name: 'Accessible Preview & Grouped Controls',
        criterion: '1.1.1 Non-text Content',
        requirement: 'The live SVG stroke preview has role="img" and aria-label, and all cap/join toggles expose aria-pressed',
        description: 'Users can verify and adjust vector stroke attributes via keyboard and screen reader.',
      },
    ],
  },
  props: [
    { name: 'defaultValue', type: 'Partial<StrokeDashEndpointState>', defaultValue: 'DEFAULT_STATE', description: 'Initial stroke weight, cap, join, dash pattern, and endpoint markers.' },
    { name: 'onChange', type: '(state: StrokeDashEndpointState) => void', defaultValue: 'undefined', description: 'Callback fired when any stroke property changes.' },
  ],
  examples: [`<StrokeDashEndpointConfigurator />`],
};
