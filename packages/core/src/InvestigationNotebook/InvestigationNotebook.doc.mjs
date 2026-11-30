export const docs = {
  name: 'InvestigationNotebook',
  displayName: 'Investigation Notebook',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['notebook', 'investigation', 'postmortem', 'markdown', 'chart', 'log', 'trace', 'cells'],
  usage: {
    description:
      'Collaborative incident investigation document workspace mixing Markdown notes with live time-synced chart, log, and trace cells plus one-click add-cell actions.',
    bestPractices: [
      { guidance: true, description: 'Lock the notebook timeframe to the incident window so graphs remain reproducible during postmortems.' },
    ],
    accessibility: [
      {
        name: 'Typed Cell Badges & Add-Cell Controls',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Each cell exposes a clear kind badge (markdown/chart/log/trace) and keyboard-accessible add buttons',
        description: 'Ensures structured authoring and review for all team members.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'INC-4821 Root Cause Investigation'", description: 'Notebook heading.' },
    { name: 'initialCells', type: 'ReadonlyArray<InvestigationCell>', defaultValue: '3 sample cells', description: 'Initial notebook cells.' },
    { name: 'timeframeLabel', type: 'string', defaultValue: "'Synced: 19:15 - 19:45 UTC'", description: 'Shared timeframe indicator.' },
    { name: 'onAddCell', type: '(cell: InvestigationCell) => void', defaultValue: 'undefined', description: 'Fired when a new cell is appended.' },
  ],
  examples: [`<InvestigationNotebook />`],
};
