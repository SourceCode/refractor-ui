export const docs = {
  name: 'EnvironmentPathEditor',
  displayName: 'Environment Variable & Path List Editor',
  group: 'IDE Build, Environment & Debugging Panels',
  category: 'ide-build-debugging',
  keywords: ['env', 'environment', 'path', 'include', 'macros', 'priority', 'reorder'],
  usage: {
    description:
      'Structured key-value (`variables`) or ordered list (`paths`) editor for managing `PATH` entries, macro variables, or include directories with Move Up/Down priority controls.',
    bestPractices: [
      { guidance: true, description: 'Use `mode="paths"` for ordered search directories where top entries take resolution precedence.' },
      { guidance: false, description: 'Never display raw production secret tokens without masking or gating behind `SecretKeyField`.' },
    ],
    accessibility: [
      {
        name: 'Keyboard Priority Reordering & Labeled Rows',
        criterion: '2.1.1 Keyboard',
        requirement: 'Provides `Move Up` / `Move Down` priority controls with disabled boundary states and indexed labels.',
        description: 'Enables complete priority management via keyboard.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Environment & Include Paths'", description: 'Editor heading.' },
    { name: 'mode', type: "'paths' | 'variables'", defaultValue: "'paths'", description: 'Ordered path list or key-value variables mode.' },
    { name: 'entries', type: 'ReadonlyArray<EnvPathEntry>', defaultValue: 'required', description: 'Ordered environment/path entries.' },
    { name: 'onChange', type: '(next: EnvPathEntry[]) => void', defaultValue: 'required', description: 'Fired on add, edit, remove, or reorder.' },
  ],
};
