export const docs = {
  name: 'RankedBreakdownList',
  displayName: 'Ranked Breakdown List',
  group: 'Observability & Metric Dashboards',
  category: 'observability-metrics',
  keywords: ['ranked', 'breakdown', 'top-list', 'endpoints', 'hosts', 'bar', 'latency'],
  usage: {
    description:
      'Ranked horizontal bar list displaying top endpoints, hosts, or queries sorted by magnitude with inline numeric values and drill-down selection.',
    bestPractices: [
      { guidance: true, description: 'Limit visible items to the top 5-10 contributors to keep dashboard density scannable.' },
    ],
    accessibility: [
      {
        name: 'Semantic Ordered Ranking',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Uses a semantic <ol> list with explicit rank numbers (#1, #2, ...) and interactive button rows',
        description: 'Assistive technologies convey both rank order and exact numeric values alongside visual bars.',
      },
    ],
  },
  props: [
    { name: 'items', type: 'ReadonlyArray<RankedBreakdownItem>', defaultValue: '5 API endpoints', description: 'Breakdown entries sorted automatically in descending order.' },
    { name: 'title', type: 'string', defaultValue: "'Top Endpoints by P95 Latency'", description: 'Header title.' },
    { name: 'unit', type: 'string', defaultValue: "'ms'", description: 'Unit suffix for inline values.' },
    { name: 'onSelectItem', type: '(item: RankedBreakdownItem) => void', defaultValue: 'undefined', description: 'Callback fired on row click.' },
  ],
  examples: [`<RankedBreakdownList title="Top Hosts by CPU" unit="%" />`],
};
