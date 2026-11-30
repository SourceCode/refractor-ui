export const docs = {
  name: 'PeriodChangeWidget',
  displayName: 'Period Change Widget',
  group: 'Observability & Metric Dashboards',
  category: 'observability-metrics',
  keywords: ['period', 'delta', 'change', 'comparison', 'regression', 'trend', 'observability'],
  usage: {
    description:
      'Comparative period-over-period delta list highlighting percentage and absolute changes against a prior time window with polarity-aware coloring.',
    bestPractices: [
      { guidance: true, description: 'Set lowerIsBetter={true} for latency and error-rate metrics so reductions render in success green.' },
    ],
    accessibility: [
      {
        name: 'Signed Deltas & Directional Icons',
        criterion: '1.4.1 Use of Color',
        requirement: 'Every delta includes an explicit +/- sign, percentage, absolute difference, and directional arrow icon',
        description: 'Ensures regressions and improvements are legible without relying solely on color.',
      },
    ],
  },
  props: [
    { name: 'metrics', type: 'ReadonlyArray<PeriodChangeMetric>', defaultValue: '4 service metrics', description: 'Current vs previous metric pairs.' },
    { name: 'title', type: 'string', defaultValue: "'Period-over-Period Delta'", description: 'Header title.' },
    { name: 'windowLabel', type: 'string', defaultValue: "'vs prior 24h'", description: 'Comparison window badge.' },
  ],
  examples: [`<PeriodChangeWidget windowLabel="vs last week" />`],
};
