export const docs = {
  name: 'TraceWaterfallInspector',
  displayName: 'Trace Waterfall Inspector',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['trace', 'waterfall', 'span', 'apm', 'inspector', 'sql', 'http', 'logs'],
  usage: {
    description:
      'Split-view APM trace inspector combining a color-coded span waterfall on top with a tabbed bottom drawer for Metadata, Logs, Host Metrics, and SQL/HTTP Payload.',
    bestPractices: [
      { guidance: true, description: 'Highlight error and warning spans distinctly so engineers jump directly to root-cause spans.' },
    ],
    accessibility: [
      {
        name: 'Selectable Spans & Tabbed Inspector Drawer',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Span bars expose aria-pressed and drawer tabs expose role="tab" + aria-selected inside role="tablist"',
        description: 'Allows full keyboard inspection of distributed trace spans and payloads.',
      },
    ],
  },
  props: [
    { name: 'traceId', type: 'string', defaultValue: "'tr-7821-9b0c'", description: 'Trace ID badge.' },
    { name: 'spans', type: 'ReadonlyArray<InspectorTraceSpan>', defaultValue: '3 sample spans', description: 'Distributed trace spans.' },
    { name: 'onSelectSpan', type: '(span: InspectorTraceSpan) => void', defaultValue: 'undefined', description: 'Callback fired when a span row is clicked.' },
  ],
  examples: [`<TraceWaterfallInspector traceId="tr-7821-9b0c" />`],
};
