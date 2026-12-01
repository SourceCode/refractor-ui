export const docs = {
  name: 'QuickActionsMacroBar',
  displayName: 'Quick Actions Macro Bar',
  group: 'Dynamic Tool & Contextual Configuration',
  category: 'tool-configuration',
  keywords: ['quick-actions', 'macro', 'automation', 'auto-tone', 'straighten', 'flatten', 'diagram'],
  usage: {
    description:
      'Compact toolbar of one-click automated workflows (Auto-Tone, Straighten, Flatten, Clean Up Diagram) with a live hover/focus preview description badge and last-run status feedback.',
    bestPractices: [
      { guidance: true, description: 'Provide a live preview description on hover and keyboard focus so destructive actions like Flatten are never surprising.' },
    ],
    accessibility: [
      {
        name: 'Focus Parity & Live Status',
        criterion: '1.4.13 Content on Hover or Focus',
        requirement: 'Macro preview descriptions trigger on both mouse hover and keyboard focus, and last-run feedback uses role="status"',
        description: 'Keyboard users receive the same workflow preview and completion confirmation as pointer users.',
      },
    ],
  },
  props: [
    { name: 'macros', type: 'ReadonlyArray<QuickMacroItem>', defaultValue: '4 default macros', description: 'List of one-click workflow macros.' },
    { name: 'onRunMacro', type: '(macroId: QuickMacroId) => void', defaultValue: 'undefined', description: 'Fired when a macro button is clicked.' },
  ],
  examples: [`<QuickActionsMacroBar />`],
};
