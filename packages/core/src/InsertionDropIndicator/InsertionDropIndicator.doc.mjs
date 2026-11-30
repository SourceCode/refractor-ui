export const docs = {
  name: 'InsertionDropIndicator',
  displayName: 'Insertion Drop Indicator',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['drop', 'indicator', 'insertion', 'drag-and-drop', 'guide', 'slot', 'page-builder'],
  usage: {
    description:
      'Glowing horizontal or vertical drop-guide bar marking the exact landing slot between blocks during drag-and-drop or quick insertion.',
    bestPractices: [
      { guidance: true, description: 'Use `orientation="horizontal"` between stacked sections and `orientation="vertical"` between side-by-side columns.' },
      { guidance: false, description: 'Keep multiple drop indicators active simultaneously during a single pointer drag.' },
    ],
    accessibility: [
      {
        name: 'Polite Drop Target Announcement',
        criterion: '4.1.3 Status Messages',
        requirement: 'Uses `role="status"` and `aria-live="polite"` with a descriptive slot label.',
        description: 'Announces the exact landing slot for keyboard-driven block reordering.',
      },
    ],
  },
  props: [
    { name: 'orientation', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: 'Bar axis orientation.' },
    { name: 'active', type: 'boolean', defaultValue: 'true', description: 'Highlights the guide when a drag target is active.' },
    { name: 'label', type: 'string', defaultValue: "'Drop block here'", description: 'Center pill text label.' },
    { name: 'onInsert', type: '() => void', defaultValue: 'undefined', description: 'Optional click handler turning the center label into an insert button.' },
  ],
};

export default docs;
