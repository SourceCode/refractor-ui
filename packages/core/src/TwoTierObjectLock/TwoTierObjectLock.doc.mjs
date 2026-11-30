export const docs = {
  name: 'TwoTierObjectLock',
  displayName: 'Two-Tier Object Lock',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['lock', 'two-tier', 'facilitator', 'protect', 'canvas', 'permissions', 'workshop'],
  usage: {
    description:
      'Two-tier object lock control supporting `unlocked`, `standard` (prevents accidental drag), and `facilitator` (owner-only protected lock) with role-aware enforcement.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `TwoTierObjectLock` in collaborative workshops to protect template frames with a facilitator lock while letting participants toggle standard drag-locks on their own objects.',
      },
      {
        guidance: false,
        description:
          'Do not rely solely on client-side disabled controls for security; mirror facilitator permissions on your backend sync server.',
      },
    ],
    accessibility: [
      {
        name: 'Pressed Tier States & Role Feedback',
        criterion: '4.1.2 Name, Role, Value & 4.1.3 Status Messages',
        requirement:
          'Exposes `aria-pressed` on each tier button, disables restricted tiers for non-facilitators, and announces state transitions via `aria-live="polite"`.',
        description:
          'Clarifies both current lock tier and permission boundaries for assistive technology users.',
      },
    ],
  },
  props: [
    {
      name: 'objectLabel',
      type: 'string',
      defaultValue: "'Workshop Architecture Frame'",
      description: 'Display name of the targeted canvas object.',
    },
    {
      name: 'lockTier',
      type: "'unlocked' | 'standard' | 'facilitator'",
      defaultValue: 'undefined',
      description: 'Controlled lock tier.',
    },
    {
      name: 'defaultLockTier',
      type: "'unlocked' | 'standard' | 'facilitator'",
      defaultValue: "'unlocked'",
      description: 'Initial uncontrolled lock tier.',
    },
    {
      name: 'isFacilitator',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Whether the current user holds facilitator privileges.',
    },
    {
      name: 'onLockTierChange',
      type: '(tier: ObjectLockTier) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when lock tier changes.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables all lock tier buttons.',
    },
  ],
  examples: [
    `<TwoTierObjectLock objectLabel="Sprint Retro Grid" onLockTierChange={(tier) => { void tier; }} />`,
  ],
};

export default docs;
