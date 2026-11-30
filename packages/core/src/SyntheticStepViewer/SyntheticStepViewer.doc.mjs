export const docs = {
  name: 'SyntheticStepViewer',
  displayName: 'Synthetic Step Viewer',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['synthetic', 'browser', 'api', 'playback', 'assertions', 'probe', 'locations'],
  usage: {
    description:
      'Multi-step browser and API synthetic playback inspector showing step pass/fail status, waterfall timings, assertion details, and global probe-location results.',
    bestPractices: [
      { guidance: true, description: 'Highlight failing assertions with both expected and observed values so on-call engineers diagnose regressions in seconds.' },
    ],
    accessibility: [
      {
        name: 'Interactive Step Selector',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Each synthetic step exposes aria-pressed and displays pass/fail icons paired with explicit assertion readouts',
        description: 'Ensures full keyboard inspection of multi-step synthetic journeys.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Checkout E2E Synthetic Journey'", description: 'Header title.' },
    { name: 'steps', type: 'ReadonlyArray<SyntheticStepItem>', defaultValue: '3 sample steps', description: 'Ordered synthetic test steps.' },
    { name: 'locations', type: 'ReadonlyArray<ProbeLocationResult>', defaultValue: '3 global probe regions', description: 'Regional synthetic run results.' },
  ],
  examples: [`<SyntheticStepViewer />`],
};
