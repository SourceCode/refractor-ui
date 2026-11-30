export const docs = {
  name: 'AffinityClusterAction',
  displayName: 'Affinity Cluster Action',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['affinity', 'cluster', 'sticky-notes', 'group', 'workshop', 'sentiment', 'tag'],
  usage: {
    description:
      'Selection action bar and optical-glass board that automatically clusters scattered sticky notes by `color`, `tag`, or `sentiment` into labeled thematic groups.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `AffinityClusterAction` after brainstorming rounds to group dozens of sticky notes into actionable clusters with one click.',
      },
      {
        guidance: false,
        description:
          'Do not use `AffinityClusterAction` for purely geometric row/column tidying; use `AutoTidyGridHandles` instead.',
      },
    ],
    accessibility: [
      {
        name: 'Dimension Toggle Group & Polite Status',
        criterion: '4.1.2 Name, Role, Value & 4.1.3 Status Messages',
        requirement:
          'Exposes `aria-pressed` on dimension toggles (`By Color`, `By Tag`, `By Sentiment`) and announces cluster counts via `aria-live="polite"`.',
        description:
          'Keeps assistive technologies updated whenever sticky notes are reorganized into clusters.',
      },
    ],
  },
  props: [
    {
      name: 'notes',
      type: 'ReadonlyArray<AffinityStickyNote>',
      defaultValue: '6 sample sticky notes',
      description: 'Sticky notes to cluster.',
    },
    {
      name: 'dimension',
      type: "'color' | 'tag' | 'sentiment'",
      defaultValue: 'undefined',
      description: 'Controlled clustering dimension.',
    },
    {
      name: 'onCluster',
      type: '(groups: ReadonlyArray<AffinityClusterGroup>, dimension: AffinityClusterDimension) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked with the computed cluster groups.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables dimension selectors and cluster actions.',
    },
  ],
  examples: [
    `<AffinityClusterAction onCluster={(groups) => { void groups; }} />`,
  ],
};

export default docs;
