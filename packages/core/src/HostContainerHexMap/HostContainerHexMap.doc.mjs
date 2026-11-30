export const docs = {
  name: 'HostContainerHexMap',
  displayName: 'Host & Container Hex Map',
  group: 'Observability & Metric Dashboards',
  category: 'observability-metrics',
  keywords: ['host', 'container', 'hex', 'map', 'cluster', 'cpu', 'memory', 'observability'],
  usage: {
    description:
      'Cluster-grouped zoomable hexagonal infrastructure grid shaded dynamically by live CPU, memory, or error load with keyboard-accessible host inspection.',
    bestPractices: [
      { guidance: true, description: 'Group hosts by availability zone or Kubernetes cluster so operators can isolate regional saturation immediately.' },
      { guidance: false, description: 'Hardcode status colors; all hex fills resolve from --prism-success-main, --prism-warning-main, and --prism-error-main.' },
    ],
    accessibility: [
      {
        name: 'Keyboard-Navigable Hex Tiles',
        criterion: '2.1.1 Keyboard',
        requirement: 'Each host hexagon exposes role="button", tabIndex={0}, aria-pressed, and IME-safe Enter/Space activation',
        description: 'Operators can inspect any host without a pointer and read telemetry updates from the aria-live="polite" footer.',
      },
    ],
  },
  props: [
    { name: 'hosts', type: 'ReadonlyArray<HexHostNode>', defaultValue: '6-host cluster set', description: 'Host telemetry items grouped by cluster.' },
    { name: 'defaultMetric', type: "'cpu' | 'memory' | 'error'", defaultValue: "'cpu'", description: 'Initial metric used to shade hexagons.' },
    { name: 'title', type: 'string', defaultValue: "'Host & Container Hex Map'", description: 'Header title.' },
    { name: 'onSelectHost', type: '(host: HexHostNode) => void', defaultValue: 'undefined', description: 'Callback fired when a host hex is selected.' },
  ],
  examples: [`<HostContainerHexMap defaultMetric="cpu" />`],
};
