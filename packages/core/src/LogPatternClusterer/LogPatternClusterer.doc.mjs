export const docs = {
  name: 'LogPatternClusterer',
  displayName: 'Log Pattern Clusterer',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['log', 'pattern', 'cluster', 'deduplicate', 'sparkline', 'template'],
  usage: {
    description:
      'Deduplicated log template cluster list displaying occurrence counts, severity badges, service tags, and inline SVG trend sparklines.',
    bestPractices: [
      { guidance: true, description: 'Use angle-bracket placeholders like <HOST> or <MS> in normalized templates so operators spot structural patterns quickly.' },
    ],
    accessibility: [
      {
        name: 'Accessible Trend Sparklines',
        criterion: '1.1.1 Non-text Content',
        requirement: 'Each sparkline SVG declares role="img", descriptive aria-label, viewBox, and prism-contain-box',
        description: 'Ensures assistive technologies announce trend context cleanly alongside exact occurrence counts.',
      },
    ],
  },
  props: [
    { name: 'clusters', type: 'ReadonlyArray<LogPatternCluster>', defaultValue: '3 normalized clusters', description: 'Log pattern clusters with trend arrays.' },
    { name: 'title', type: 'string', defaultValue: "'Log Pattern Clusters'", description: 'Header title.' },
    { name: 'onSelectCluster', type: '(cluster: LogPatternCluster) => void', defaultValue: 'undefined', description: 'Callback invoked when a cluster is clicked.' },
  ],
  examples: [`<LogPatternClusterer />`],
};
