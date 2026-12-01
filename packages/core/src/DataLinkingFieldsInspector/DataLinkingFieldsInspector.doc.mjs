export const docs = {
  name: 'DataLinkingFieldsInspector',
  displayName: 'Data Linking & Fields Inspector',
  group: 'Diagramming, Shapes & Smart Containers',
  category: 'diagramming-shapes',
  keywords: ['data-linking', 'csv', 'spreadsheet', 'fields', 'formula', 'inspector', 'diagram', 'badges'],
  usage: {
    description:
      'Side panel binding CSV/spreadsheet/cloud records to diagram shapes, exposing key-value tags, inline formula badges (e.g. =SUM(cost)), a record switcher, and per-field visibility toggles.',
    bestPractices: [
      { guidance: true, description: 'Prefix computed field expressions with "=" so formula badges are visually distinct from raw record values.' },
    ],
    accessibility: [
      {
        name: 'Per-Field Visibility Toggles',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Each field visibility toggle announces its action ("Show/Hide field <key>") and exposes aria-pressed',
        description: 'Users can control which bound data fields render on a shape via keyboard.',
      },
    ],
  },
  props: [
    { name: 'defaultRecords', type: 'ReadonlyArray<LinkedDataRecord>', defaultValue: '2 CSV service records', description: 'Bound dataset records with key-value and formula fields.' },
    { name: 'onRecordChange', type: '(record: LinkedDataRecord) => void', defaultValue: 'undefined', description: 'Callback fired when switching the bound record.' },
    { name: 'onFieldsChange', type: '(recordId: string, fields: ReadonlyArray<LinkedFieldEntry>) => void', defaultValue: 'undefined', description: 'Callback fired when field visibility changes or a formula is added.' },
  ],
  examples: [`<DataLinkingFieldsInspector />`],
};
