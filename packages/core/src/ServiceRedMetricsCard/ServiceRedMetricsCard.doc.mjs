export const docs = {
  name: 'ServiceRedMetricsCard',
  displayName: 'Service RED Metrics Card',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['red', 'metrics', 'apm', 'service', 'rate', 'errors', 'duration', 'p99'],
  usage: {
    description:
      'Microservice APM overview header displaying the three RED golden signals: Request rate (req/s), Error rate (%), and Duration percentiles (p50, p95, p99).',
    bestPractices: [
      { guidance: true, description: 'Place at the top of a service detail view above TraceWaterfallInspector and ContinuousProfilerView.' },
    ],
    accessibility: [
      {
        name: 'Explicit Health Status & Metric Headings',
        criterion: '1.4.1 Use of Color',
        requirement: 'Pairs error-rate color accents with explicit HEALTHY/DEGRADED/CRITICAL badges and labeled metric tiles',
        description: 'Ensures rapid comprehension of service health across all themes and assistive technologies.',
      },
    ],
  },
  props: [
    { name: 'serviceName', type: 'string', defaultValue: "'checkout-svc'", description: 'Service identifier.' },
    { name: 'environment', type: 'string', defaultValue: "'prod'", description: 'Environment label.' },
    { name: 'requestRateRps', type: 'number', defaultValue: '2840', description: 'Throughput in requests per second.' },
    { name: 'errorRatePct', type: 'number', defaultValue: '0.42', description: 'Error rate percentage.' },
    { name: 'p50Ms', type: 'number', defaultValue: '34', description: 'Median latency in milliseconds.' },
    { name: 'p95Ms', type: 'number', defaultValue: '148', description: '95th percentile latency in ms.' },
    { name: 'p99Ms', type: 'number', defaultValue: '312', description: '99th percentile latency in ms.' },
  ],
  examples: [`<ServiceRedMetricsCard serviceName="payments-svc" errorRatePct={2.4} p99Ms={540} />`],
};
