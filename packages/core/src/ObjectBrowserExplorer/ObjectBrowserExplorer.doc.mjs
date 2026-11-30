export const docs = {
  name: 'ObjectBrowserExplorer',
  displayName: 'Object Browser / Symbol Explorer',
  group: 'IDE Build, Environment & Debugging Panels',
  category: 'ide-build-debugging',
  keywords: ['object-browser', 'symbol-explorer', 'namespaces', 'classes', 'members', 'api-docs'],
  usage: {
    description:
      'Multi-pane reference viewer displaying namespaces/libraries, classes/types, and member signatures alongside a bottom documentation summary pane.',
    bestPractices: [
      { guidance: true, description: 'Populate complete typed member signatures and concise doc summaries so developers can browse SDKs without leaving the IDE.' },
      { guidance: false, description: 'Avoid flat unstructured member lists; organize cleanly under Namespace -> Type -> Member.' },
    ],
    accessibility: [
      {
        name: 'Three-Column Keyboard Selection & Summary Pane',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Exposes `aria-pressed` selection buttons across all three panes with a readable bottom documentation summary.',
        description: 'Supports responsive stacking on narrow viewports.',
      },
    ],
  },
  props: [
    { name: 'namespaces', type: 'ReadonlyArray<SymbolNamespaceEntry>', defaultValue: 'required', description: 'Hierarchical namespace/type/member symbol catalog.' },
    { name: 'onSelectMember', type: '(member: SymbolMemberEntry) => void', defaultValue: 'undefined', description: 'Fired when a member symbol is selected.' },
  ],
};
