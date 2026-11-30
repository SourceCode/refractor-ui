export const docs = {
  name: 'StampReactionEmoteWheel',
  displayName: 'Stamp & Reaction Emote Wheel',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['stamp', 'reaction', 'emote', 'wheel', 'radial', 'burst', 'multiplayer', 'feedback'],
  usage: {
    description:
      'Radial optical-glass picker for dropping persistent board stamps (`+1`, checkmark, star, `?`) or triggering ephemeral live reaction bursts during multiplayer workshops.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `StampReactionEmoteWheel` so participants can give lightweight visual feedback without interrupting the speaker.',
      },
      {
        guidance: false,
        description:
          'Do not mix persistent stamps and ephemeral bursts without an explicit mode indicator; keep the active wheel mode clear.',
      },
    ],
    accessibility: [
      {
        name: 'Action-Labeled Radial Buttons & Polite Announcements',
        criterion: '2.4.4 Link Purpose & 4.1.3 Status Messages',
        requirement:
          'Labels every radial button with the active mode and emote (`Drop +1`, `Burst Star`), exposes `aria-pressed` on mode toggles, and announces placed stamps or bursts via `aria-live="polite"`.',
        description:
          'Makes radial stamping and reaction bursts fully usable with keyboard navigation and screen readers.',
      },
    ],
  },
  props: [
    {
      name: 'mode',
      type: "'stamp' | 'burst'",
      defaultValue: 'undefined',
      description: 'Controlled wheel mode.',
    },
    {
      name: 'defaultMode',
      type: "'stamp' | 'burst'",
      defaultValue: "'stamp'",
      description: 'Initial uncontrolled wheel mode.',
    },
    {
      name: 'onDropStamp',
      type: '(stamp: PlacedStamp) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when dropping a persistent stamp.',
    },
    {
      name: 'onTriggerBurst',
      type: '(kind: StampEmoteKind, label: string) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when triggering an ephemeral reaction burst.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables wheel mode toggles and radial buttons.',
    },
  ],
  examples: [
    `<StampReactionEmoteWheel onDropStamp={(s) => { void s; }} />`,
  ],
};

export default docs;
