export const docs = {
  name: 'SpatialCommentPinFilter',
  displayName: 'Spatial Comment Pin Filter',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['comment', 'pins', 'filter', 'mentions', 'resolved', 'unresolved', 'spatial'],
  usage: {
    description:
      'Coordinate-anchored spatial comment pin canvas with quick filter pills for `unresolved`, `@mentions`, and `resolved` threads plus an inline selected-thread preview card.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `SpatialCommentPinFilter` to let reviewers triage open canvas feedback or jump straight to `@mentions` without cluttering the viewport.',
      },
      {
        guidance: false,
        description:
          'Do not render transient chat messages as comment pins; use `MultiplayerCursorChat` for ephemeral callouts.',
      },
    ],
    accessibility: [
      {
        name: 'Descriptive Pin Buttons & Filter Press States',
        criterion: '4.1.2 Name, Role, Value',
        requirement:
          'Labels each coordinate pin with its author (`Comment pin by ...`), applies `aria-pressed` to filter pills and active pins, and presents the selected thread in readable DOM order.',
        description:
          'Ensures spatial comment threads are fully navigable by keyboard and screen reader.',
      },
    ],
  },
  props: [
    {
      name: 'pins',
      type: 'ReadonlyArray<SpatialCommentPin>',
      defaultValue: '3 sample comment pins',
      description: 'Coordinate-anchored comment pins.',
    },
    {
      name: 'filter',
      type: "'unresolved' | 'mentions' | 'resolved'",
      defaultValue: 'undefined',
      description: 'Controlled active filter.',
    },
    {
      name: 'onFilterChange',
      type: '(filter: CommentPinFilterKind) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when switching filters.',
    },
    {
      name: 'onSelectPin',
      type: '(pin: SpatialCommentPin) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when a spatial pin is selected.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables filter pills and pin selection.',
    },
  ],
  examples: [
    `<SpatialCommentPinFilter onSelectPin={(pin) => { void pin; }} />`,
  ],
};

export default docs;
