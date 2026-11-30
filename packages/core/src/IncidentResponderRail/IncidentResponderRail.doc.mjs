export const docs = {
  name: 'IncidentResponderRail',
  displayName: 'Incident Responder Rail',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['incident', 'responder', 'war-room', 'sev-1', 'timeline', 'snapshots', 'on-call'],
  usage: {
    description:
      'Incident war-room layout combining a severity badge, assigned responder roles, pinned telemetry snapshots, and a chronological activity log.',
    bestPractices: [
      { guidance: true, description: 'Pin key chart and log snapshots during active mitigation to accelerate postmortem authoring.' },
    ],
    accessibility: [
      {
        name: 'Structured War-Room Landmarks',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Uses semantic lists for responder roles, pinned snapshots, and chronological activity entries',
        description: 'Allows responders using assistive tech to scan incident status and ownership rapidly.',
      },
    ],
  },
  props: [
    { name: 'incidentId', type: 'string', defaultValue: "'INC-4821'", description: 'Incident ticket identifier.' },
    { name: 'title', type: 'string', defaultValue: "'Elevated Checkout 504 Timeouts in us-east-1'", description: 'Incident summary.' },
    { name: 'severity', type: "'SEV-1' | 'SEV-2' | 'SEV-3'", defaultValue: "'SEV-1'", description: 'Incident severity level.' },
    { name: 'responders', type: 'ReadonlyArray<ResponderRole>', defaultValue: '3 responder roles', description: 'Assigned incident roles.' },
    { name: 'pinnedSnapshots', type: 'ReadonlyArray<string>', defaultValue: '2 pinned snapshots', description: 'Pinned telemetry snapshots.' },
    { name: 'timeline', type: 'ReadonlyArray<IncidentTimelineEntry>', defaultValue: '3 activity entries', description: 'Chronological activity log.' },
  ],
  examples: [`<IncidentResponderRail incidentId="INC-4821" severity="SEV-1" />`],
};
