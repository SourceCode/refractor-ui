export const docs = {
  name: 'VectorPathAnchorBar',
  displayName: 'Vector Path Anchor Bar',
  group: 'Selection, Vector & Masking',
  category: 'selection-vector-masking',
  keywords: ['vector', 'bezier', 'anchor', 'corner', 'smooth', 'symmetric', 'split', 'join', 'simplify', 'curves'],
  usage: {
    description:
      'Contextual Bezier path toolbar switching anchor types (corner, smooth, symmetric), Split/Join Path actions, Simplify node-count slider, and Convert Shape to Curves.',
    bestPractices: [
      { guidance: true, description: 'Preview the estimated reduced point count before applying path simplification.' },
    ],
    accessibility: [
      {
        name: 'Grouped Anchor Controls',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Anchor mode toggles are grouped with aria-pressed states and the simplify slider has an explicit aria-label',
        description: 'Keyboard users can switch Bezier handle constraints and simplify paths without a pointer.',
      },
    ],
  },
  props: [
    { name: 'defaultAnchorType', type: "'corner' | 'smooth' | 'symmetric'", defaultValue: "'smooth'", description: 'Initial active Bezier anchor mode.' },
    { name: 'nodeCount', type: 'number', defaultValue: '24', description: 'Current path node count used to compute simplify estimates.' },
    { name: 'defaultSimplifyTolerance', type: 'number', defaultValue: '25', description: 'Initial simplify slider percentage (0-100).' },
    { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables all path controls.' },
    { name: 'onAnchorTypeChange', type: '(anchorType: VectorAnchorType) => void', defaultValue: 'undefined', description: 'Callback fired when anchor mode changes.' },
    { name: 'onSplitPath', type: '() => void', defaultValue: 'undefined', description: 'Callback fired when Split Path is clicked.' },
    { name: 'onJoinPath', type: '() => void', defaultValue: 'undefined', description: 'Callback fired when Join Path is clicked.' },
    { name: 'onSimplify', type: '(tolerance: number, targetNodes: number) => void', defaultValue: 'undefined', description: 'Callback fired when Apply Simplify is clicked.' },
    { name: 'onConvertToCurves', type: '() => void', defaultValue: 'undefined', description: 'Callback fired when Convert Shape to Curves is clicked.' },
  ],
  examples: [`<VectorPathAnchorBar nodeCount={32} />`],
};
