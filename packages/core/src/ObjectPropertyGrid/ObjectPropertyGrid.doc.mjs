export const docs = {
  name: 'ObjectPropertyGrid',
  displayName: 'Object Property Grid (Categorized / A–Z)',
  group: 'Property Inspectors & Type Editors',
  category: 'property-inspectors-editors',
  keywords: ['property-grid', 'inspector', 'categorized', 'alphabetical', 'object-selector', 'ide'],
  usage: {
    description:
      'Dense two-column inspector (`Property | Value`) equipped with an active-object selector dropdown, Categorized vs. A–Z sort toggles, inline editors, and a bottom description pane explaining the selected parameter.',
    bestPractices: [
      { guidance: true, description: 'Provide crisp 1-sentence descriptions on every `ObjectPropertyField` so the bottom help pane guides users.' },
      { guidance: false, description: 'Avoid dumping ungrouped fields; assign clear categories such as Appearance, Layout, and Behavior.' },
    ],
    accessibility: [
      {
        name: 'Mobile-Safe Scrollable Table & Labeled Inputs',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Wraps `<table>` in `overflow-x-auto` with `<thead>`/`<tbody>` and labels every inline editor.',
        description: 'Ensures keyboard and mobile usability in dense inspector layouts.',
      },
    ],
  },
  props: [
    { name: 'objects', type: 'ReadonlyArray<InspectableObjectEntry>', defaultValue: 'required', description: 'Inspectable objects listed in the top selector.' },
    { name: 'defaultSortMode', type: "'categorized' | 'alphabetical'", defaultValue: "'categorized'", description: 'Initial property grouping/sorting mode.' },
    { name: 'onPropertyChange', type: '(objId, key, val) => void', defaultValue: 'undefined', description: 'Fired when an inline value changes.' },
  ],
};
