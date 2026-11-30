export const docs = {
  name: 'MetricTagQueryBuilder',
  displayName: 'Metric Tag Query Builder',
  group: 'Observability & Metric Dashboards',
  category: 'observability-metrics',
  keywords: ['metric', 'query', 'builder', 'tag', 'aggregation', 'p99', 'group-by', 'promql'],
  usage: {
    description:
      'Structured metric query bar combining aggregation selector (avg, p99, p95, sum, max), metric picker, interactive tag filter chips, group-by facet, and live query expression preview.',
    bestPractices: [
      { guidance: true, description: 'Keep tag syntax consistent (key:value) and expose the generated expression string for copy/paste into alerts.' },
    ],
    accessibility: [
      {
        name: 'IME-Safe Tag Entry & Labeled Controls',
        criterion: '2.1.1 Keyboard & 4.1.2 Name, Role, Value',
        requirement: 'Tag input guards Enter with !e.nativeEvent.isComposing, and every selector and remove button provides an explicit aria-label',
        description: 'Ensures smooth keyboard authoring across international IMEs and assistive technologies.',
      },
    ],
  },
  props: [
    { name: 'availableMetrics', type: 'ReadonlyArray<string>', defaultValue: '4 core metrics', description: 'Selectable metric names.' },
    { name: 'availableGroupBy', type: 'ReadonlyArray<string>', defaultValue: 'host, service, region, cluster, status_code', description: 'Selectable group-by dimensions.' },
    { name: 'defaultAggregation', type: "'avg' | 'p99' | 'p95' | 'sum' | 'max'", defaultValue: "'p99'", description: 'Initial aggregation function.' },
    { name: 'defaultMetric', type: 'string', defaultValue: "'trace.http.request.duration'", description: 'Initial metric name.' },
    { name: 'defaultTags', type: 'ReadonlyArray<string>', defaultValue: "['env:prod', 'region:us-west-2']", description: 'Initial tag filters.' },
    { name: 'defaultGroupBy', type: 'string', defaultValue: "'service'", description: 'Initial group-by facet.' },
    { name: 'onChange', type: '(query: MetricQueryState) => void', defaultValue: 'undefined', description: 'Fired when any part of the query changes.' },
  ],
  examples: [`<MetricTagQueryBuilder defaultAggregation="avg" defaultGroupBy="host" />`],
};
