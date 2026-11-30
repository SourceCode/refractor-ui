export const docs = {
  name: 'ErrorTrackingGrouper',
  displayName: 'Error Tracking Grouper',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['error', 'tracking', 'exception', 'fingerprint', 'stack', 'inbox', 'users'],
  usage: {
    description:
      'Deduplicated exception inbox grouped by stack fingerprint with first/last seen timestamps, occurrence counts, affected user counts, and mini trend bars.',
    bestPractices: [
      { guidance: true, description: 'Order groups by affectedUsers or recent spike rate so customer-facing regressions surface first.' },
    ],
    accessibility: [
      {
        name: 'Interactive Exception Cards',
        criterion: '2.1.1 Keyboard',
        requirement: 'Each exception group renders as a native focusable button displaying exception type, message, timestamps, and impact counts',
        description: 'Allows keyboard operators to triage exceptions without relying on hover-only tooltips.',
      },
    ],
  },
  props: [
    { name: 'groups', type: 'ReadonlyArray<TrackedErrorGroup>', defaultValue: '2 sample error groups', description: 'Grouped exception entries.' },
    { name: 'title', type: 'string', defaultValue: "'Error Tracking Inbox'", description: 'Header title.' },
    { name: 'onSelectGroup', type: '(group: TrackedErrorGroup) => void', defaultValue: 'undefined', description: 'Callback fired when a group is clicked.' },
  ],
  examples: [`<ErrorTrackingGrouper />`],
};
