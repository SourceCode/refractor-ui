export const docs = {
  name: 'TemplateVariableBar',
  displayName: 'Template Variable Bar',
  group: 'Observability & Metric Dashboards',
  category: 'observability-metrics',
  keywords: ['template', 'variable', 'filter', 'pill', 'env', 'region', 'service', 'scope'],
  usage: {
    description:
      'Dynamic dropdown pill bar (e.g. env:prod, region:us-west-2, service:*) that re-scopes all dashboard widgets with one-click reset.',
    bestPractices: [
      { guidance: true, description: 'Include a wildcard "*" option for high-cardinality dimensions like service or host.' },
    ],
    accessibility: [
      {
        name: 'Explicitly Labeled Scope Selectors',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Each dropdown selector is wrapped in a label with an explicit aria-label naming its template key',
        description: 'Keyboard and screen-reader users can navigate and modify dashboard scope filters effortlessly.',
      },
    ],
  },
  props: [
    { name: 'variables', type: 'ReadonlyArray<TemplateVariableDef>', defaultValue: 'env, region, service', description: 'Variable definitions with selectable options.' },
    { name: 'onChange', type: '(values: Record<string, string>) => void', defaultValue: 'undefined', description: 'Callback invoked with the updated variable map.' },
  ],
  examples: [`<TemplateVariableBar />`],
};
