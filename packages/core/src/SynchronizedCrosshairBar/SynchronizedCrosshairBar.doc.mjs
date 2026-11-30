export const docs = {
  name: 'SynchronizedCrosshairBar',
  displayName: 'Synchronized Crosshair Bar',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['crosshair', 'scrub', 'sync', 'timestamp', 'cursor', 'charts', 'dashboard'],
  usage: {
    description:
      'Shared hover/scrub controller aligning vertical timestamp cursors across multiple dashboard charts with live synchronized metric readouts.',
    bestPractices: [
      { guidance: true, description: 'Pass onScrub to your dashboard context so every chart renders a vertical cursor line at the exact same timestamp.' },
    ],
    accessibility: [
      {
        name: 'Keyboard-Scrubbable Range Slider',
        criterion: '2.1.1 Keyboard & 4.1.3 Status Messages',
        requirement: 'Uses a native <input type="range"> with aria-label and an aria-live="polite" readout strip',
        description: 'Keyboard users can step across timestamps with ArrowLeft/ArrowRight and hear aligned telemetry values.',
      },
    ],
  },
  props: [
    { name: 'samples', type: 'ReadonlyArray<CrosshairSamplePoint>', defaultValue: '6 aligned timestamps', description: 'Timestamped sample metrics.' },
    { name: 'defaultIndex', type: 'number', defaultValue: '3', description: 'Initial cursor index.' },
    { name: 'onScrub', type: '(index: number, sample: CrosshairSamplePoint) => void', defaultValue: 'undefined', description: 'Fired when the cursor scrubs to a new timestamp.' },
  ],
  examples: [`<SynchronizedCrosshairBar defaultIndex={2} />`],
};
