export const docs = {
  name: 'MonitorStatusMatrix',
  displayName: 'Monitor Status Matrix',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['monitor', 'alert', 'matrix', 'mute', 'downtime', 'warn', 'ok', 'no-data'],
  usage: {
    description:
      'Summary grid aggregating OK, Warn, Alert, and No Data monitors with per-monitor one-click mute and global maintenance downtime toggle.',
    bestPractices: [
      { guidance: true, description: 'Wire onToggleDowntime to suppress noisy paging alerts during planned deployments.' },
    ],
    accessibility: [
      {
        name: 'Accessible Mute & Downtime Toggles',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Every mute button names its target monitor via aria-label and exposes aria-pressed',
        description: 'Allows operators to silence individual alerts or schedule downtime via keyboard cleanly.',
      },
    ],
  },
  props: [
    { name: 'monitors', type: 'ReadonlyArray<MonitorMatrixItem>', defaultValue: '4 sample monitors', description: 'Monitors with status and scope.' },
    { name: 'defaultDowntime', type: 'boolean', defaultValue: 'false', description: 'Initial downtime suppression state.' },
    { name: 'onToggleMute', type: '(monitorId: string, muted: boolean) => void', defaultValue: 'undefined', description: 'Fired when a monitor mute toggle is clicked.' },
    { name: 'onToggleDowntime', type: '(active: boolean) => void', defaultValue: 'undefined', description: 'Fired when global downtime toggles.' },
  ],
  examples: [`<MonitorStatusMatrix />`],
};
