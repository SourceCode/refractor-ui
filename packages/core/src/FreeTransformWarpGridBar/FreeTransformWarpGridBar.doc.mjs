export const docs = {
  name: 'FreeTransformWarpGridBar',
  displayName: 'Free Transform & Warp Grid Bar',
  group: 'Selection, Vector & Masking',
  category: 'selection-vector-masking',
  keywords: ['transform', 'pivot', 'aspect-ratio', 'rotation', 'skew', 'perspective', 'warp', 'bezier', 'mesh'],
  usage: {
    description:
      'On-canvas transform strip exposing a 9-dot X/Y pivot-point selector, width/height inputs with aspect-ratio lock, rotation angle, skew/perspective toggles, and a Bezier mesh warp preset selector.',
    bestPractices: [
      { guidance: true, description: 'Keep aspect-ratio lock enabled by default so proportional scaling preserves artwork geometry.' },
    ],
    accessibility: [
      {
        name: 'Named Pivot Grid Controls',
        criterion: '2.4.6 Headings and Labels',
        requirement: 'Each dot in the 3x3 pivot grid exposes an explicit aria-label (e.g., "Pivot top-left") and aria-pressed state',
        description: 'Keyboard users can select any transform origin anchor accurately.',
      },
    ],
  },
  props: [
    { name: 'defaultValue', type: 'Partial<FreeTransformWarpState>', defaultValue: 'DEFAULT_STATE', description: 'Initial pivot, dimensions, rotation, and warp settings.' },
    { name: 'onChange', type: '(state: FreeTransformWarpState) => void', defaultValue: 'undefined', description: 'Callback fired whenever any transform parameter updates.' },
  ],
  examples: [`<FreeTransformWarpGridBar />`],
};
