export const docs = {
  name: 'QueryThresholdKpiTile',
  displayName: 'Query Threshold KPI Tile',
  group: 'Observability & Metric Dashboards',
  category: 'observability-metrics',
  keywords: ['kpi', 'metric', 'threshold', 'query', 'alert', 'warning', 'critical', 'tile'],
  usage: {
    description:
      'Bold headline metric card that automatically shifts across ok, warning, and critical optical states based on configurable warning and critical thresholds.',
    bestPractices: [
      { guidance: true, description: 'Use direction="below" for availability or cache-hit-ratio KPIs where lower numbers indicate degradation.' },
    ],
    accessibility: [
      {
        name: 'Textual & Iconic Threshold Badges',
        criterion: '1.4.1 Use of Color',
        requirement: 'Threshold state is communicated with explicit OK/WARNING/CRITICAL labels and distinct icons alongside border and value color shifts',
        description: 'Users with color-vision deficiency can immediately distinguish healthy, warning, and critical metrics.',
      },
    ],
  },
  props: [
    { name: 'label', type: 'string', defaultValue: "'Checkout API P99 Latency'", description: 'Metric heading.' },
    { name: 'value', type: 'number', defaultValue: '248', description: 'Current metric value.' },
    { name: 'unit', type: 'string', defaultValue: "'ms'", description: 'Display unit.' },
    { name: 'warningThreshold', type: 'number', defaultValue: '200', description: 'Warning threshold.' },
    { name: 'criticalThreshold', type: 'number', defaultValue: '400', description: 'Critical threshold.' },
    { name: 'direction', type: "'above' | 'below'", defaultValue: "'above'", description: 'Threshold evaluation direction.' },
    { name: 'query', type: 'string', defaultValue: "'p99:trace.http.request.duration{service:checkout}'", description: 'Metric query string.' },
  ],
  examples: [`<QueryThresholdKpiTile label="Error Rate" value={5.2} unit="%" warningThreshold={1} criticalThreshold={5} />`],
};
