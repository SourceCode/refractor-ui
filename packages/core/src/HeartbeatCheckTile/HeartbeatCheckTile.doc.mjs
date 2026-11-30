export const docs = {
  name: 'HeartbeatCheckTile',
  displayName: 'Heartbeat Check Tile',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['heartbeat', 'ping', 'ssl', 'probe', 'health', 'synthetic', 'check'],
  usage: {
    description:
      'Status-block widget aggregating pass, warning, and fail counts for synthetic pings, TLS/SSL certificate checks, and HTTP health probes.',
    bestPractices: [
      { guidance: true, description: 'Surface SSL expiration warnings at least 14 days ahead of certificate renewal cutoffs.' },
    ],
    accessibility: [
      {
        name: 'Textual Pass/Warn/Fail Counts',
        criterion: '1.4.1 Use of Color',
        requirement: 'Aggregate counts and per-probe badges spell out PASS, WARN, and FAIL explicitly',
        description: 'Ensures probe health is scannable without relying on color alone.',
      },
    ],
  },
  props: [
    { name: 'probes', type: 'ReadonlyArray<HeartbeatProbeItem>', defaultValue: '4 sample probes', description: 'Synthetic ping, SSL, and HTTP probe items.' },
    { name: 'title', type: 'string', defaultValue: "'Synthetic Heartbeat Checks'", description: 'Header title.' },
  ],
  examples: [`<HeartbeatCheckTile />`],
};
