export const docs = {
  name: 'SmartConnectorAnchors',
  displayName: 'Smart Connector & Anchors',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['connector', 'anchors', 'arrow', 'elbow', 'curved', 'straight', 'flowchart', 'svg'],
  usage: {
    description:
      'Canvas node attachment dots paired with a straight, curved, or elbow SVG connector (`viewBox` + `prism-contain-box`) and an inline-editable midpoint label.',
    bestPractices: [
      { guidance: true, description: 'Use `elbow` routing for technical architecture diagrams and `curved` routing for mind maps.' },
      { guidance: false, description: 'Do not omit `viewBox` or `prism-contain-box` on connector SVGs.' },
    ],
    accessibility: [
      {
        name: 'Labeled Anchor Dots & IME-Safe Midpoint Label',
        criterion: '2.1.1 Keyboard & 4.1.2 Name, Role, Value',
        requirement: 'Each attachment dot is a focusable button with `aria-pressed` and directional label; midpoint label editing guards Enter against IME composition.',
        description: 'Enables keyboard users to inspect anchors, switch routing styles, and edit connector labels.',
      },
    ],
  },
  props: [
    { name: 'routeStyle', type: "'straight' | 'curved' | 'elbow'", defaultValue: 'undefined', description: 'Controlled connector routing style.' },
    { name: 'defaultRouteStyle', type: "'straight' | 'curved' | 'elbow'", defaultValue: "'curved'", description: 'Initial uncontrolled routing style.' },
    { name: 'onRouteStyleChange', type: '(style: ConnectorRouteStyle) => void', defaultValue: 'undefined', description: 'Fired when routing style changes.' },
    { name: 'label', type: 'string', defaultValue: 'undefined', description: 'Controlled midpoint label.' },
    { name: 'defaultLabel', type: 'string', defaultValue: "'Triggers API'", description: 'Initial midpoint label.' },
    { name: 'onLabelChange', type: '(label: string) => void', defaultValue: 'undefined', description: 'Fired when midpoint label changes.' },
    { name: 'sourceLabel', type: 'string', defaultValue: "'Checkout Form'", description: 'Source node label.' },
    { name: 'targetLabel', type: 'string', defaultValue: "'Payment Service'", description: 'Target node label.' },
    { name: 'onAnchorClick', type: "(node: 'source' | 'target', side: AnchorSide) => void", defaultValue: 'undefined', description: 'Fired when an attachment dot is clicked.' },
  ],
  examples: [`<SmartConnectorAnchors defaultRouteStyle="elbow" defaultLabel="HTTPS POST" />`],
};

export default docs;
