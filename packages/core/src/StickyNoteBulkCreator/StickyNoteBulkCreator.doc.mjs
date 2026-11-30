export const docs = {
  name: 'StickyNoteBulkCreator',
  displayName: 'Sticky Note & Bulk Creator',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['sticky', 'note', 'bulk', 'brainstorm', 'tags', 'swatch', 'creator', 'canvas'],
  usage: {
    description:
      'Tactile optical glass sticky note with tone swatch switching, author attribution, removable/addable tags, and a Bulk Mode modal converting pasted multi-line text into individual sticky notes.',
    bestPractices: [
      { guidance: true, description: 'Use Bulk Mode when importing brainstorm lists or interview quotes onto a board.' },
      { guidance: false, description: 'Do not use raw hex colors for sticky note swatches; stick to `--prism-*` semantic tones.' },
    ],
    accessibility: [
      {
        name: 'Tone Radio Group & IME-Safe Tag Entry',
        criterion: '2.1.1 Keyboard & 4.1.2 Name, Role, Value',
        requirement: 'Uses `role="radiogroup"` for tone swatches, guards Enter tag submission against IME composition, and announces bulk creation counts politely.',
        description: 'Ensures smooth keyboard operation across international input methods.',
      },
    ],
  },
  props: [
    { name: 'tone', type: 'StickyNoteTone', defaultValue: 'undefined', description: 'Controlled tone swatch.' },
    { name: 'defaultTone', type: 'StickyNoteTone', defaultValue: "'warning'", description: 'Initial uncontrolled tone.' },
    { name: 'onToneChange', type: '(tone: StickyNoteTone) => void', defaultValue: 'undefined', description: 'Fired when tone changes.' },
    { name: 'defaultText', type: 'string', defaultValue: 'string', description: 'Initial sticky note text.' },
    { name: 'author', type: 'string', defaultValue: "'Maya Chen'", description: 'Author attribution label.' },
    { name: 'defaultTags', type: 'ReadonlyArray<string>', defaultValue: "['ux', 'q4']", description: 'Initial tags list.' },
    { name: 'onBulkCreate', type: '(notes: ReadonlyArray<CreatedStickyNote>) => void', defaultValue: 'undefined', description: 'Fired when bulk notes are generated.' },
  ],
  examples: [`<StickyNoteBulkCreator onBulkCreate={(notes) => console.warn(notes.length)} />`],
};

export default docs;
