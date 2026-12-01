export const docs = {
  name: 'PathfinderShapeBooleanBar',
  displayName: 'Pathfinder Shape Boolean Bar',
  group: 'Selection, Vector & Masking',
  category: 'selection-vector-masking',
  keywords: ['pathfinder', 'boolean', 'unite', 'minus-front', 'intersect', 'exclude', 'flatten', 'expand', 'vector'],
  usage: {
    description:
      'One-click vector geometry boolean strip for Unite, Minus Front, Intersect, Exclude, and Flatten / Expand with live operation feedback.',
    bestPractices: [
      { guidance: true, description: 'Pass selectedCount so binary boolean operations stay disabled when fewer than two shapes are selected.' },
    ],
    accessibility: [
      {
        name: 'Live Operation Feedback',
        criterion: '4.1.3 Status Messages',
        requirement: 'An aria-live="polite" status badge announces the selected shape count and active geometry operation',
        description: 'Users receive immediate confirmation when a compound path operation is triggered.',
      },
    ],
  },
  props: [
    { name: 'selectedCount', type: 'number', defaultValue: '2', description: 'Number of selected vector shapes.' },
    { name: 'defaultOperation', type: 'PathfinderOperation', defaultValue: 'undefined', description: 'Initial highlighted operation.' },
    { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables all operations.' },
    { name: 'onOperation', type: '(operation: PathfinderOperation) => void', defaultValue: 'undefined', description: 'Callback fired when an operation button is clicked.' },
  ],
  examples: [`<PathfinderShapeBooleanBar selectedCount={3} />`],
};
