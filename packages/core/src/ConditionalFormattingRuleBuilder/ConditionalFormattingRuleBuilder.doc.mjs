export const docs = {
  name: 'ConditionalFormattingRuleBuilder',
  displayName: 'Conditional Formatting Rule Builder',
  group: 'Diagramming, Shapes & Smart Containers',
  category: 'diagramming-shapes',
  keywords: ['conditional-formatting', 'rules', 'if-then', 'and', 'or', 'diagram', 'badge', 'tone'],
  usage: {
    description:
      'Visual If / Then rule drawer dynamically updating shape fill tone, border tone, or status badge based on shape text or custom data fields with AND / OR combinator logic.',
    bestPractices: [
      { guidance: true, description: 'Use semantic tones (warning, error, success) so conditional highlights adapt automatically across optical themes.' },
    ],
    accessibility: [
      {
        name: 'Indexed Rule Labels',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Every rule field, operator, value, action target, tone, and remove button has an explicit indexed aria-label',
        description: 'Screen-reader users can author and edit multi-clause conditional rules without ambiguity.',
      },
    ],
  },
  props: [
    { name: 'defaultValue', type: 'Partial<ConditionalFormattingState>', defaultValue: '2 sample rules (AND)', description: 'Initial combinator and conditional rules.' },
    { name: 'onChange', type: '(state: ConditionalFormattingState) => void', defaultValue: 'undefined', description: 'Callback fired whenever rules or combinator change.' },
  ],
  examples: [`<ConditionalFormattingRuleBuilder />`],
};
