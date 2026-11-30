export const docs = {
  name: 'LogContextDrawer',
  displayName: 'Log Context Drawer',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['log', 'context', 'drawer', 'json', 'attributes', 'host', 'inspector'],
  usage: {
    description:
      'Log detail inspection panel with a structured JSON Attributes tab and a "View in Context" tab showing surrounding log lines from the same host.',
    bestPractices: [
      { guidance: true, description: 'Highlight the selected log line with isCurrent={true} inside contextLines so operators keep orientation.' },
    ],
    accessibility: [
      {
        name: 'ARIA Tablist Switching',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'JSON Attributes and View in Context tabs expose role="tab" and aria-selected inside role="tablist"',
        description: 'Enables clear keyboard and screen-reader switching between parsed metadata and host-level log context.',
      },
    ],
  },
  props: [
    { name: 'entry', type: 'LogContextEntry', defaultValue: 'Sample timeout error log', description: 'Selected log record and parsed attributes.' },
    { name: 'contextLines', type: 'ReadonlyArray<SurroundingLogLine>', defaultValue: '4 host context lines', description: 'Adjacent log lines on the same host.' },
    { name: 'onClose', type: '() => void', defaultValue: 'undefined', description: 'Optional close callback.' },
  ],
  examples: [`<LogContextDrawer />`],
};
