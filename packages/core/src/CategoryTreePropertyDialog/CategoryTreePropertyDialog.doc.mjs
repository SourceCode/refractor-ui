export const docs = {
  name: 'CategoryTreePropertyDialog',
  displayName: 'Category-Tree Property Dialog',
  group: 'Property Sheets & Classic Configuration Dialogs',
  category: 'property-sheets-dialogs',
  keywords: ['category-tree', 'property-pages', 'dialog', 'settings', 'ide', 'split-pane'],
  usage: {
    description:
      'Split configuration window with a collapsible category tree on the left (e.g. Common Properties vs. Configuration Properties) that swaps dense parameter forms on the right.',
    bestPractices: [
      { guidance: true, description: 'Pass `<ConfigurationScopeBar />` via `scopeBar` when settings vary by Debug/Release or platform.' },
      { guidance: false, description: 'Avoid nesting trees deeper than 3 levels inside modal dialogs.' },
    ],
    accessibility: [
      {
        name: 'WAI-ARIA Tree & Dialog Structure',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `role="tree"`, `role="treeitem"`, `aria-expanded`, and `aria-selected`.',
        description: 'Keeps deep hierarchical property categories navigable and clear.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Project Property Pages'", description: 'Dialog heading.' },
    { name: 'categories', type: 'ReadonlyArray<PropertyCategoryNode>', defaultValue: 'required', description: 'Hierarchical category tree nodes.' },
    { name: 'scopeBar', type: 'ReactNode', defaultValue: 'undefined', description: 'Optional top Configuration/Platform scope strip.' },
    { name: 'dirty', type: 'boolean', defaultValue: 'false', description: 'Enables the Apply button.' },
  ],
};
