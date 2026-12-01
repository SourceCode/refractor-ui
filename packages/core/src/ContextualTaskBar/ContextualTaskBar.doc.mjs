export const docs = {
  name: 'ContextualTaskBar',
  displayName: 'Contextual Task Bar',
  group: 'Dynamic Tool & Contextual Configuration',
  category: 'tool-configuration',
  keywords: ['contextual', 'floating', 'pill', 'canvas', 'selection', 'pin', 'collapse', 'generative-fill'],
  usage: {
    description:
      'Floating, pinnable glass pill following active canvas selection with quick next-step actions (Select Subject, Remove Background, Adjust Colors, Rotate/Flip, Generative Fill), pin/unpin toggle, and collapse/expand toggle.',
    bestPractices: [
      { guidance: true, description: 'Allow users to pin the floating bar to a fixed position when performing repetitive edits.' },
    ],
    accessibility: [
      {
        name: 'Pin & Collapse State Announcements',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Pin toggle uses aria-pressed and collapse toggle exposes aria-expanded',
        description: 'Screen readers accurately report whether the floating task bar is pinned or collapsed.',
      },
    ],
  },
  props: [
    { name: 'selectionLabel', type: 'string', defaultValue: "'Active Selection'", description: 'Label describing the active canvas selection.' },
    { name: 'actions', type: 'ReadonlyArray<ContextualTaskAction>', defaultValue: '5 default actions', description: 'Quick next-step action definitions.' },
    { name: 'pinned', type: 'boolean', defaultValue: 'undefined', description: 'Controlled pin state.' },
    { name: 'collapsed', type: 'boolean', defaultValue: 'undefined', description: 'Controlled collapse state.' },
    { name: 'onAction', type: '(actionId: ContextualTaskActionId) => void', defaultValue: 'undefined', description: 'Fired when a quick action is triggered.' },
  ],
  examples: [`<ContextualTaskBar selectionLabel="Portrait Layer" />`],
};
