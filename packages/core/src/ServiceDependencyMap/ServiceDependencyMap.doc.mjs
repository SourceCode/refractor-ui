export const docs = {
  name: 'ServiceDependencyMap',
  displayName: 'Service Dependency Map',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['service', 'dependency', 'map', 'topology', 'svg', 'graph', 'upstream', 'downstream'],
  usage: {
    description:
      'Interactive SVG node-and-edge topology graph highlighting upstream/downstream service dependencies, live traffic volume (req/s), and optical health rings.',
    bestPractices: [
      { guidance: true, description: 'Highlight connected edges on node selection so operators can trace blast radius immediately.' },
    ],
    accessibility: [
      {
        name: 'Keyboard-Selectable SVG Topology Nodes',
        criterion: '2.1.1 Keyboard',
        requirement: 'Each SVG node exposes role="button", tabIndex={0}, aria-pressed, and IME-safe Enter/Space selection inside a viewBox + prism-contain-box SVG',
        description: 'Ensures topology exploration works seamlessly via keyboard and screen reader.',
      },
    ],
  },
  props: [
    { name: 'nodes', type: 'ReadonlyArray<DependencyServiceNode>', defaultValue: '5-service graph', description: 'Positioned service nodes with RPS and health.' },
    { name: 'edges', type: 'ReadonlyArray<DependencyServiceEdge>', defaultValue: '5 directed edges', description: 'Directed traffic links between nodes.' },
    { name: 'title', type: 'string', defaultValue: "'Service Dependency Map'", description: 'Header title.' },
    { name: 'onSelectNode', type: '(node: DependencyServiceNode) => void', defaultValue: 'undefined', description: 'Callback invoked when a service node is selected.' },
  ],
  examples: [`<ServiceDependencyMap />`],
};
