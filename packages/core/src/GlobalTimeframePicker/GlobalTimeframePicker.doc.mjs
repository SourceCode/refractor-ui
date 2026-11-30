export const docs = {
  name: 'GlobalTimeframePicker',
  displayName: 'Global Timeframe Picker',
  group: 'Observability & Metric Dashboards',
  category: 'observability-metrics',
  keywords: ['timeframe', 'time', 'range', 'picker', 'live-tail', 'preset', 'dashboard', 'observability'],
  usage: {
    description:
      'Dashboard-wide time controller offering relative presets (Past 15m, 1h, 1d, 1w), custom absolute UTC date-range inputs, and a live-tail auto-refresh toggle.',
    bestPractices: [
      { guidance: true, description: 'Bind onChange to your shared dashboard query state so every metric tile and log panel re-queries in sync.' },
    ],
    accessibility: [
      {
        name: 'Pressed State & Labeled Date Inputs',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Preset buttons and Live Tail toggle expose aria-pressed, and custom datetime inputs provide explicit labels',
        description: 'Screen readers announce active timeframe presets and live-tail streaming state unambiguously.',
      },
    ],
  },
  props: [
    { name: 'defaultPreset', type: "'15m' | '1h' | '1d' | '1w' | 'custom'", defaultValue: "'1h'", description: 'Initial relative or custom timeframe.' },
    { name: 'defaultFrom', type: 'string', defaultValue: "'2026-11-30T18:00'", description: 'Initial start datetime for custom range.' },
    { name: 'defaultTo', type: 'string', defaultValue: "'2026-11-30T19:00'", description: 'Initial end datetime for custom range.' },
    { name: 'defaultLiveTail', type: 'boolean', defaultValue: 'false', description: 'Initial live-tail toggle state.' },
    { name: 'onChange', type: '(selection: TimeframeSelection) => void', defaultValue: 'undefined', description: 'Fired on preset, range, or live-tail change.' },
  ],
  examples: [`<GlobalTimeframePicker defaultPreset="15m" defaultLiveTail />`],
};
