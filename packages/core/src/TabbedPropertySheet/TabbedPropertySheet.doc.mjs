export const docs = {
  name: 'TabbedPropertySheet',
  displayName: 'Tabbed Property Sheet (OK / Cancel / Apply)',
  group: 'Property Sheets & Classic Configuration Dialogs',
  category: 'property-sheets-dialogs',
  keywords: ['property-sheet', 'tabs', 'ok', 'cancel', 'apply', 'help', 'settings', 'dialog'],
  usage: {
    description:
      'Classic multi-page settings dialog featuring single-row or stacked tabs at the top and persistent OK, Cancel, Apply, and optional Help buttons anchored along the bottom.',
    bestPractices: [
      { guidance: true, description: 'Bind `dirty` to unsaved form edits so `Apply` enables only when changes are pending.' },
      { guidance: false, description: 'Avoid placing more than 10 tabs without enabling `stackedTabs` or switching to `CategoryTreePropertyDialog`.' },
    ],
    accessibility: [
      {
        name: 'ARIA Dialog & Tablist Semantics',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `role="dialog"`, `role="tablist"`, `role="tab"`, `aria-selected`, and `role="tabpanel"`.',
        description: 'Ensures keyboard and screen-reader clarity across multi-page property sheets.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Properties'", description: 'Dialog heading text.' },
    { name: 'pages', type: 'ReadonlyArray<PropertySheetPage>', defaultValue: 'required', description: 'Property pages rendered as top tabs.' },
    { name: 'stackedTabs', type: 'boolean', defaultValue: 'false', description: 'Wraps tabs into stacked rows.' },
    { name: 'dirty', type: 'boolean', defaultValue: 'false', description: 'Enables the Apply button and Modified badge.' },
    { name: 'showHelp', type: 'boolean', defaultValue: 'false', description: 'Displays the optional Help button.' },
  ],
};
