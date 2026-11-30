export const docs = {
  name: 'DotVotingSessionBar',
  displayName: 'Dot Voting Session Bar',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['dot-voting', 'voting', 'poll', 'ranking', 'workshop', 'facilitation', 'tokens'],
  usage: {
    description:
      'Guided workshop dot-voting bar with per-user vote budgets, clickable `+`/`-` vote tokens per candidate, and a ranked winner results view.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `DotVotingSessionBar` to converge on top priorities after clustering sticky notes in design sprints or retrospectives.',
      },
      {
        guidance: false,
        description:
          'Do not allow users to exceed `voteLimit`; disable add-vote buttons once remaining votes reach zero.',
      },
    ],
    accessibility: [
      {
        name: 'Item-Specific Vote Controls & Ranked Summary',
        criterion: '2.4.4 Link Purpose & 4.1.3 Status Messages',
        requirement:
          'Labels every `+`/`-` vote button with its candidate name (`Add vote to ...`), disables exhausted actions, and announces the top-ranked winner via `aria-live="polite"`.',
        description:
          'Makes dot voting transparent and operable for keyboard and screen-reader participants.',
      },
    ],
  },
  props: [
    {
      name: 'items',
      type: 'ReadonlyArray<DotVotingItem>',
      defaultValue: '4 sample voting items',
      description: 'Candidate items users can allocate dot votes to.',
    },
    {
      name: 'voteLimit',
      type: 'number',
      defaultValue: '5',
      description: 'Maximum votes each user can cast.',
    },
    {
      name: 'onVoteChange',
      type: '(results: ReadonlyArray<DotVotingResult>) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked whenever vote tallies change.',
    },
    {
      name: 'onShowResults',
      type: '(ranked: ReadonlyArray<DotVotingResult>) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when toggling into ranked results view.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables voting and results controls.',
    },
  ],
  examples: [
    `<DotVotingSessionBar voteLimit={5} onShowResults={(ranked) => { void ranked; }} />`,
  ],
};

export default docs;
