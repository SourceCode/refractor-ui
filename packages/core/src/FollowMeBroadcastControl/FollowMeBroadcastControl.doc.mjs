export const docs = {
  name: 'FollowMeBroadcastControl',
  displayName: 'Follow-Me Broadcast Control',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['follow-me', 'broadcast', 'presenter', 'viewport', 'sync', 'avatars', 'multiplayer'],
  usage: {
    description:
      'Facilitator broadcast pill (`Bring Everyone Here`) paired with clickable participant avatars to sync collaborators to the presenter viewport or follow an individual collaborator.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `FollowMeBroadcastControl` in multiplayer canvases so facilitators can summon all viewers to their viewport or jump to a teammate’s active frame.',
      },
      {
        guidance: false,
        description:
          'Do not keep both broadcast and single-user follow active simultaneously; starting a broadcast automatically clears single-user follow mode.',
      },
    ],
    accessibility: [
      {
        name: 'Pressed Broadcast & Avatar States',
        criterion: '4.1.2 Name, Role, Value & 4.1.3 Status Messages',
        requirement:
          'Exposes `aria-pressed` on the broadcast toggle and every participant avatar button, with polite `aria-live="polite"` sync announcements.',
        description:
          'Ensures screen-reader users know who they are following or whether their own viewport is actively broadcasting.',
      },
    ],
  },
  props: [
    {
      name: 'participants',
      type: 'ReadonlyArray<BroadcastParticipant>',
      defaultValue: '4 sample collaborators',
      description: 'Clickable workshop participants.',
    },
    {
      name: 'broadcasting',
      type: 'boolean',
      defaultValue: 'undefined',
      description: 'Controlled broadcasting state.',
    },
    {
      name: 'onBroadcastingChange',
      type: '(broadcasting: boolean) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when broadcast mode toggles.',
    },
    {
      name: 'onFollowParticipant',
      type: '(participant: BroadcastParticipant | null) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when following or unfollowing a participant.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables broadcast and follow buttons.',
    },
  ],
  examples: [
    `<FollowMeBroadcastControl onBroadcastingChange={(on) => { void on; }} />`,
  ],
};

export default docs;
