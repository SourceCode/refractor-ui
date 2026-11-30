export const docs = {
  name: 'CompilerFlagMatrix',
  displayName: 'Compiler / CLI Flag Matrix',
  group: 'IDE Build, Environment & Debugging Panels',
  category: 'ide-build-debugging',
  keywords: ['compiler', 'cli', 'flags', 'build', 'command-line', 'matrix', 'preview'],
  usage: {
    description:
      'Form of checkboxes and enum dropdowns for compiler or CLI build options paired with a read-only bottom preview displaying the exact generated command line in real time.',
    bestPractices: [
      { guidance: true, description: 'Reuse `buildCompilerCommandLine()` on the server or CLI runner so UI preview and executed flags never drift.' },
      { guidance: false, description: 'Avoid interpolating unsanitized user shell strings directly into shell commands without escaping.' },
    ],
    accessibility: [
      {
        name: 'Labeled Checkboxes, Selects & Selectable Preview',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Labels every flag checkbox and dropdown explicitly and keeps the live command preview readable and keyboard-copyable.',
        description: 'Ensures accessible build configuration.',
      },
    ],
  },
  props: [
    { name: 'executable', type: 'string', defaultValue: "'clang++'", description: 'Command executable prefix.' },
    { name: 'options', type: 'ReadonlyArray<CompilerFlagOption>', defaultValue: 'required', description: 'Boolean and enum compiler flag definitions.' },
    { name: 'onChange', type: '(next: CompilerFlagOption[]) => void', defaultValue: 'required', description: 'Fired when any flag option updates.' },
  ],
};
