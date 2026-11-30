export const docs = {
  name: 'EventDeploymentOverlay',
  displayName: 'Event & Deployment Overlay',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['deploy', 'event', 'overlay', 'marker', 'autoscale', 'config', 'alert'],
  usage: {
    description:
      'Chronological feed of deploys, configuration changes, autoscaling events, and alerts with a toggle to project vertical markers onto dashboard charts.',
    bestPractices: [
      { guidance: true, description: 'Use onToggleMarkers to synchronize vertical reference lines across all time-series charts on the page.' },
    ],
    accessibility: [
      {
        name: 'Pressed Projection Toggle & Ordered Feed',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Marker projection button exposes aria-pressed and events render inside a semantic <ol> timeline',
        description: 'Clearly communicates overlay state and chronological ordering to assistive technologies.',
      },
    ],
  },
  props: [
    { name: 'events', type: 'ReadonlyArray<DeploymentOverlayEvent>', defaultValue: '4 sample events', description: 'Chronological release/ops events.' },
    { name: 'defaultProjectMarkers', type: 'boolean', defaultValue: 'true', description: 'Initial marker projection state.' },
    { name: 'onToggleMarkers', type: '(projected: boolean) => void', defaultValue: 'undefined', description: 'Callback when projection toggle changes.' },
  ],
  examples: [`<EventDeploymentOverlay defaultProjectMarkers />`],
};
