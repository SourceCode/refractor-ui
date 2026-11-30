export const docs = {
  name: 'SharedWorkshopTimer',
  displayName: 'Shared Workshop Timer',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['timer', 'countdown', 'workshop', 'ambient', 'music', 'facilitation', 'timebox'],
  usage: {
    description:
      'Synced workshop countdown pill with Start/Pause/Reset controls, `+1m`/`+5m` quick increments, and an ambient focus music toggle.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `SharedWorkshopTimer` to timebox silent brainstorming, dot voting, and critique rounds across multiplayer sessions.',
      },
      {
        guidance: false,
        description:
          'Do not auto-play audio without an explicit user toggle; keep `defaultMusicEnabled` off by default.',
      },
    ],
    accessibility: [
      {
        name: 'Tabular Countdown & Toggle Press State',
        criterion: '4.1.2 Name, Role, Value & 4.1.3 Status Messages',
        requirement:
          'Uses `tabular-nums` monospace numerals to avoid layout jitter, exposes `aria-pressed` on the ambient music toggle, and announces completion via `aria-live="polite"`.',
        description:
          'Ensures clear timebox visibility and non-intrusive status updates for all participants.',
      },
    ],
  },
  props: [
    {
      name: 'initialSeconds',
      type: 'number',
      defaultValue: '300',
      description: 'Starting countdown duration in seconds.',
    },
    {
      name: 'running',
      type: 'boolean',
      defaultValue: 'undefined',
      description: 'Controlled running state.',
    },
    {
      name: 'musicEnabled',
      type: 'boolean',
      defaultValue: 'undefined',
      description: 'Controlled ambient music toggle state.',
    },
    {
      name: 'onComplete',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when the countdown reaches 00:00.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables all timer buttons.',
    },
  ],
  examples: [
    `<SharedWorkshopTimer initialSeconds={300} onComplete={() => {}} />`,
  ],
};

export default docs;
