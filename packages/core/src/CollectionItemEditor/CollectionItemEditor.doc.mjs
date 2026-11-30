export const docs = {
  name: 'CollectionItemEditor',
  displayName: 'Collection / Array Item Editor',
  group: 'Property Inspectors & Type Editors',
  category: 'property-inspectors-editors',
  keywords: ['collection', 'array', 'editor', 'reorder', 'add', 'remove', 'property-grid'],
  usage: {
    description:
      'Split editor with a reorderable list of child items on the left (`Add`, `Remove`, `Up`, `Down`) and a live property form on the right to configure the selected item’s fields.',
    bestPractices: [
      { guidance: true, description: 'Provide a custom `createItem` factory to seed domain-specific fields when `Add` is clicked.' },
      { guidance: false, description: 'Avoid mutating `items` in place; pass immutable arrays through `onChange`.' },
    ],
    accessibility: [
      {
        name: 'Listbox Selection & Explicit Reorder Controls',
        criterion: '2.1.1 Keyboard',
        requirement: 'Provides keyboard-operable `Add`, `Remove`, `Up`, and `Down` buttons with disabled boundary guards.',
        description: 'Allows complete collection reordering without pointer drag.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Collection Item Editor'", description: 'Editor heading.' },
    { name: 'items', type: 'ReadonlyArray<CollectionItemRecord>', defaultValue: 'required', description: 'Ordered collection items.' },
    { name: 'onChange', type: '(next: CollectionItemRecord[]) => void', defaultValue: 'required', description: 'Fired on add/remove/reorder/field edit.' },
  ],
};
