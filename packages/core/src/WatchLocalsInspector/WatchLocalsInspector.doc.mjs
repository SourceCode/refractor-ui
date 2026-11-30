export const docs = {
  name: 'WatchLocalsInspector',
  displayName: 'Watch & Locals Variable Inspector',
  group: 'IDE Build, Environment & Debugging Panels',
  category: 'ide-build-debugging',
  keywords: ['watch', 'locals', 'debugger', 'variables', 'tree-grid', 'pin', 'inspector'],
  usage: {
    description:
      'Expandable tree-grid for inspecting live runtime objects, nested properties, and types during execution, complete with inline value editing and pin-to-source toggles.',
    bestPractices: [
      { guidance: true, description: 'Use `onTogglePin` to attach pinned variables as floating overlays next to source lines in `CodeEditor`.' },
      { guidance: false, description: 'Avoid expanding deeply cyclic object graphs automatically; lazy-load nested children beyond depth 2.' },
    ],
    accessibility: [
      {
        name: 'Scrollable Tree-Grid Table & Pressed Pin States',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Wraps `<table>` in `overflow-x-auto` with `aria-expanded` row toggles and `aria-pressed` pin buttons.',
        description: 'Full keyboard inspection of nested runtime state.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Watch & Locals'", description: 'Panel title.' },
    { name: 'variables', type: 'ReadonlyArray<WatchVariableNode>', defaultValue: 'required', description: 'Hierarchical runtime variable tree.' },
    { name: 'onValueEdit', type: '(id: string, nextValue: string) => void', defaultValue: 'undefined', description: 'Fired on inline value mutation.' },
    { name: 'onTogglePin', type: '(id: string) => void', defaultValue: 'undefined', description: 'Fired when pinning/unpinning a variable.' },
  ],
};
