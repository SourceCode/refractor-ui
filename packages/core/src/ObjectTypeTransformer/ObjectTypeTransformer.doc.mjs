export const docs = {
  name: 'ObjectTypeTransformer',
  displayName: 'Object Type Transformer',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['transform', 'convert', 'sticky', 'shape', 'card', 'checklist', 'canvas'],
  usage: {
    description:
      'Contextual converter bar and live preview that switches a selected canvas object between `sticky`, `shape`, `card`, and `checklist` in place while preserving its text content.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `ObjectTypeTransformer` in selection toolbars so facilitators can turn brainstorming stickies into structured work cards or checklists without re-typing.',
      },
      {
        guidance: false,
        description:
          'Do not drop multi-line text when switching from checklist back to sticky; preserve newline-delimited content.',
      },
    ],
    accessibility: [
      {
        name: 'Toggle Group & Labeled Text Editor',
        criterion: '1.3.1 Info and Relationships & 4.1.2 Name, Role, Value',
        requirement:
          'Uses `aria-pressed` on format buttons, associates the preserved-text `<textarea>` with `<label htmlFor>`, and announces format changes via `aria-live="polite"`.',
        description:
          'Ensures full keyboard and screen-reader control over in-place object format conversion.',
      },
    ],
  },
  props: [
    {
      name: 'objectType',
      type: "'sticky' | 'shape' | 'card' | 'checklist'",
      defaultValue: 'undefined',
      description: 'Controlled object format.',
    },
    {
      name: 'defaultObjectType',
      type: "'sticky' | 'shape' | 'card' | 'checklist'",
      defaultValue: "'sticky'",
      description: 'Initial uncontrolled object format.',
    },
    {
      name: 'text',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Controlled text preserved across conversions.',
    },
    {
      name: 'onTransform',
      type: '(nextType: TransformableObjectKind, preservedText: string) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when switching object types.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables format buttons, checklist items, and text editing.',
    },
  ],
  examples: [
    `<ObjectTypeTransformer onTransform={(type, text) => { void type; void text; }} />`,
  ],
};

export default docs;
