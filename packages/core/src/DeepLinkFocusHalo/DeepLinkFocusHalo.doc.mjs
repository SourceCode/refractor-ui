export const docs = {
  name: 'DeepLinkFocusHalo',
  displayName: 'Deep-Link Focus Halo',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['deep-link', 'focus', 'halo', 'highlight', 'coordinate', 'beacon', 'canvas'],
  usage: {
    description:
      'Pulsing optical highlight halo drawing immediate attention to a specific canvas widget or frame opened via a direct coordinate URL.',
    bestPractices: [
      { guidance: true, description: 'Allow users to dismiss the halo or re-ping it when verifying shared board links.' },
      { guidance: false, description: 'Do not leave multiple pulsing halos active simultaneously across the board.' },
    ],
    accessibility: [
      {
        name: 'Decorative Halo & Explicit Dismiss Control',
        criterion: '2.2.2 Pause, Stop, Hide',
        requirement: 'Marks the pulsing ring `aria-hidden="true"` and provides an explicit Dismiss / Ping toggle button.',
        description: 'Allows users sensitive to motion to dismiss the highlight immediately.',
      },
    ],
  },
  props: [
    { name: 'active', type: 'boolean', defaultValue: 'undefined', description: 'Controlled active halo state.' },
    { name: 'defaultActive', type: 'boolean', defaultValue: 'true', description: 'Initial uncontrolled active state.' },
    { name: 'onActiveChange', type: '(active: boolean) => void', defaultValue: 'undefined', description: 'Fired when halo is dismissed or re-pinged.' },
    { name: 'targetLabel', type: 'string', defaultValue: "'Frame #3 — Checkout Flow'", description: 'Label of the targeted node.' },
    { name: 'coordinateLabel', type: 'string', defaultValue: "'x: 1420, y: 680'", description: 'Coordinate badge text.' },
    { name: 'children', type: 'ReactNode', defaultValue: 'undefined', description: 'Target content wrapped inside the halo.' },
  ],
  examples: [`<DeepLinkFocusHalo targetLabel="Pricing Artboard" coordinateLabel="x: 820, y: 310" />`],
};

export default docs;
