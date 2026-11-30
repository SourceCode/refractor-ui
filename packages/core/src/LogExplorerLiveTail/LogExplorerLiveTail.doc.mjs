export const docs = {
  name: 'LogExplorerLiveTail',
  displayName: 'Log Explorer Live Tail',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['logs', 'explorer', 'live-tail', 'histogram', 'severity', 'table', 'search'],
  usage: {
    description:
      'Searchable log explorer table with severity color strips, top volume histogram bar, severity quick filters, and live tailing toggle.',
    bestPractices: [
      { guidance: true, description: 'Wire onSelectLog to open LogContextDrawer so operators can inspect structured JSON attributes and surrounding host lines.' },
    ],
    accessibility: [
      {
        name: 'Responsive Table & Explicit Controls',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Table uses semantic <thead>/<tbody> inside an overflow-x-auto scroll container, and filter/tail buttons expose aria-pressed',
        description: 'Ensures dense log streams remain keyboard-operable and responsive across narrow viewports.',
      },
    ],
  },
  props: [
    { name: 'logs', type: 'ReadonlyArray<ExplorerLogRow>', defaultValue: '5 sample log events', description: 'Log records displayed in the table.' },
    { name: 'volumeBuckets', type: 'ReadonlyArray<number>', defaultValue: '12 volume buckets', description: 'Histogram bar values rendered above the table.' },
    { name: 'defaultLiveTail', type: 'boolean', defaultValue: 'true', description: 'Initial live tail state.' },
    { name: 'onSelectLog', type: '(log: ExplorerLogRow) => void', defaultValue: 'undefined', description: 'Callback fired when a log row is clicked.' },
  ],
  examples: [`<LogExplorerLiveTail defaultLiveTail />`],
};
