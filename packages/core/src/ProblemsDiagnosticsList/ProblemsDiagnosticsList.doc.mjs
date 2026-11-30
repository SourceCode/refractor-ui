export const docs = {
  name: 'ProblemsDiagnosticsList',
  displayName: 'Problems / Diagnostics List',
  group: 'IDE Build, Environment & Debugging Panels',
  category: 'ide-build-debugging',
  keywords: ['problems', 'diagnostics', 'errors', 'warnings', 'lint', 'compiler', 'table'],
  usage: {
    description:
      'Filterable, sortable table of compiler/linter errors, warnings, and info messages with severity counts, error codes, and clickable `file:line` navigation triggers.',
    bestPractices: [
      { guidance: true, description: 'Bind `onSelectDiagnostic` to jump directly to the file and line inside `CodeEditor`.' },
      { guidance: false, description: 'Never convey severity solely by color; explicit textual labels (`error`, `warning`, `info`) remain visible.' },
    ],
    accessibility: [
      {
        name: 'Mobile-Safe Scrollable Table & Textual Severity',
        criterion: '1.4.1 Use of Color',
        requirement: 'Wraps `<table>` in `overflow-x-auto` with `<thead>`/`<tbody>` and renders clickable `<button>` file locations.',
        description: 'Accessible diagnostics navigation on desktop and mobile.',
      },
    ],
  },
  props: [
    { name: 'diagnostics', type: 'ReadonlyArray<DiagnosticItem>', defaultValue: 'required', description: 'Errors, warnings, and info diagnostic rows.' },
    { name: 'onSelectDiagnostic', type: '(item: DiagnosticItem) => void', defaultValue: 'undefined', description: 'Fired when a diagnostic location is clicked.' },
  ],
};
