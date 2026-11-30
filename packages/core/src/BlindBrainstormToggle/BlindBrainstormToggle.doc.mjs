export const docs = {
  name: 'BlindBrainstormToggle',
  displayName: 'Blind Brainstorm Toggle',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['blind', 'brainstorm', 'private', 'reveal', 'stickies', 'groupthink', 'facilitation'],
  usage: {
    description:
      'Private brainstorming switch that obscures peer sticky notes to prevent anchoring bias until the facilitator clicks `Reveal All`.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `BlindBrainstormToggle` during divergent ideation so participants see only their own notes until the reveal moment.',
      },
      {
        guidance: false,
        description:
          'Do not merely CSS-blur sensitive peer text in DOM without redacting content; replace obscured copy until revealed.',
      },
    ],
    accessibility: [
      {
        name: 'ARIA Switch & Redacted Obscured Copy',
        criterion: '4.1.2 Name, Role, Value & 4.1.3 Status Messages',
        requirement:
          'Uses `role="switch"` with `aria-checked`, redacts hidden peer text cleanly in the DOM, and announces reveal state changes via `aria-live="polite"`.',
        description:
          'Guarantees screen-reader users experience the same blind-brainstorm privacy as sighted participants.',
      },
    ],
  },
  props: [
    {
      name: 'stickies',
      type: 'ReadonlyArray<BrainstormSticky>',
      defaultValue: '4 sample brainstorm stickies',
      description: 'Brainstorm sticky notes displayed on the board.',
    },
    {
      name: 'blindMode',
      type: 'boolean',
      defaultValue: 'undefined',
      description: 'Controlled private brainstorm state.',
    },
    {
      name: 'defaultBlindMode',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Initial uncontrolled blind mode state.',
    },
    {
      name: 'onRevealAll',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when facilitator clicks Reveal All.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables switch and Reveal All button.',
    },
  ],
  examples: [
    `<BlindBrainstormToggle onRevealAll={() => {}} />`,
  ],
};

export default docs;
