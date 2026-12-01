export const docs = {
  name: 'LineRoutingJumpStyleBar',
  displayName: 'Line Routing & Jump Style Bar',
  group: 'Diagramming, Shapes & Smart Containers',
  category: 'diagramming-shapes',
  keywords: ['connector', 'routing', 'straight', 'curved', 'orthogonal', 'line-jump', 'arc', 'gap', 'magnetic-ports'],
  usage: {
    description:
      'Connector configuration strip switching between Straight, Curved, and Orthogonal routing, toggleable line-jump arcs (none, arc, gap), and magnetic port snapping.',
    bestPractices: [
      { guidance: true, description: 'Enable Arc or Gap line jumps on dense architecture diagrams so crossing connectors remain legible.' },
    ],
    accessibility: [
      {
        name: 'Grouped Routing & Jump Controls',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Routing mode, jump style, and magnetic port controls expose aria-pressed states inside named groups',
        description: 'Screen-reader users can inspect and change connector routing semantics accurately.',
      },
    ],
  },
  props: [
    { name: 'defaultValue', type: 'Partial<LineRoutingJumpState>', defaultValue: '{ routing: "orthogonal", jumpStyle: "arc", magneticSnap: true }', description: 'Initial connector configuration.' },
    { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables all connector controls.' },
    { name: 'onChange', type: '(state: LineRoutingJumpState) => void', defaultValue: 'undefined', description: 'Callback fired when routing, jump style, or magnetic snapping changes.' },
  ],
  examples: [`<LineRoutingJumpStyleBar />`],
};
