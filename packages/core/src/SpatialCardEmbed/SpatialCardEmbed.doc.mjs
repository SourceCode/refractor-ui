export const docs = {
  name: 'SpatialCardEmbed',
  displayName: 'Spatial Card / Doc Embed',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['spatial', 'card', 'embed', 'document', 'kanban', 'side-peek', 'scrollable'],
  usage: {
    description:
      'Scrollable on-canvas mini-document or Kanban card with status badge, owner attribution, and a Side Peek expand toggle for deeper reading without leaving the board.',
    bestPractices: [
      { guidance: true, description: 'Use `onSidePeekChange` to open a full workspace drawer when users expand a dense spec card.' },
      { guidance: false, description: 'Do not render unbounded multi-page prose on the canvas without a scrollable container.' },
    ],
    accessibility: [
      {
        name: 'Article Landmark & Expandable Side-Peek Control',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `role="article"` with heading title and `aria-expanded` on the Side Peek toggle.',
        description: 'Lets assistive technology users identify embedded docs and toggle expanded context.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'SPEC-204 · Spatial Camera Spec'", description: 'Card heading.' },
    { name: 'statusLabel', type: 'string', defaultValue: "'In Review'", description: 'Status badge text.' },
    { name: 'owner', type: 'string', defaultValue: "'Alex Rivera'", description: 'Owner attribution.' },
    { name: 'bodyLines', type: 'ReadonlyArray<string>', defaultValue: 'DEFAULT_LINES', description: 'Scrollable excerpt paragraphs.' },
    { name: 'sidePeekOpen', type: 'boolean', defaultValue: 'undefined', description: 'Controlled side-peek state.' },
    { name: 'defaultSidePeekOpen', type: 'boolean', defaultValue: 'false', description: 'Initial uncontrolled side-peek state.' },
    { name: 'onSidePeekChange', type: '(open: boolean) => void', defaultValue: 'undefined', description: 'Fired when side-peek toggles.' },
    { name: 'children', type: 'ReactNode', defaultValue: 'undefined', description: 'Optional custom body content.' },
  ],
  examples: [`<SpatialCardEmbed title="Design Critique Notes" statusLabel="Approved" />`],
};

export default docs;
