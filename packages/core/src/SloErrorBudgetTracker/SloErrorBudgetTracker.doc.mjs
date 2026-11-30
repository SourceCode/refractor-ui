export const docs = {
  name: 'SloErrorBudgetTracker',
  displayName: 'SLO Error Budget Tracker',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['slo', 'sla', 'error-budget', 'uptime', 'reliability', 'sre'],
  usage: {
    description:
      'Reliability card tracking current uptime vs SLO target (e.g. 99.95%), remaining error budget percentage, and a segmented historical status bar.',
    bestPractices: [
      { guidance: true, description: 'Use rolling 30-day windows so release freeze decisions align with burn-rate alerts.' },
    ],
    accessibility: [
      {
        name: 'Textual Budget Status & Labeled History Strip',
        criterion: '1.4.1 Use of Color',
        requirement: 'Status badge displays HEALTHY, AT-RISK, or BREACHED text alongside exact percentages and an aria-labeled history bar',
        description: 'Ensures reliability posture is legible across all themes and assistive devices.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Checkout API Availability SLO'", description: 'SLO title.' },
    { name: 'targetPct', type: 'number', defaultValue: '99.95', description: 'Target uptime percentage.' },
    { name: 'currentPct', type: 'number', defaultValue: '99.97', description: 'Current measured uptime percentage.' },
    { name: 'remainingBudgetPct', type: 'number', defaultValue: '64.2', description: 'Remaining error budget percentage (0..100).' },
    { name: 'windowLabel', type: 'string', defaultValue: "'30d rolling'", description: 'Rolling window caption.' },
    { name: 'historySlots', type: "ReadonlyArray<'ok' | 'degraded' | 'breach'>", defaultValue: '20 intervals', description: 'Historical compliance slots.' },
  ],
  examples: [`<SloErrorBudgetTracker targetPct={99.95} currentPct={99.91} remainingBudgetPct={18} />`],
};
