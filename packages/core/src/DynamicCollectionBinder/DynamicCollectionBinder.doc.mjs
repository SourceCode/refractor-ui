export const docs = {
  name: 'DynamicCollectionBinder',
  displayName: 'Dynamic Collection Binder',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['cms', 'binding', 'dynamic', 'collection', 'field', 'store', 'data-source'],
  usage: {
    description:
      'Field binder button and popover connecting a static design slot to live CMS or storefront fields (Product Title, Price, Author, Collection Image) with one-click unbind.',
    bestPractices: [
      { guidance: true, description: 'Show a live sample value next to each CMS field so designers verify formatting before binding.' },
      { guidance: false, description: 'Bind an incompatible image URL field to a currency slot without validating `fieldType`.' },
    ],
    accessibility: [
      {
        name: 'ARIA Listbox Field Picker',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Field choices expose `role="listbox"` and `role="option"` with `aria-selected`, plus an explicit unbind button.',
        description: 'Allows full keyboard selection and unbinding of dynamic CMS fields.',
      },
    ],
  },
  props: [
    { name: 'slotLabel', type: 'string', defaultValue: "'Hero Headline Slot'", description: 'Label of the design slot being bound.' },
    { name: 'boundFieldId', type: 'string | null', defaultValue: 'undefined', description: 'Controlled bound field ID.' },
    { name: 'fields', type: 'ReadonlyArray<CollectionFieldOption>', defaultValue: '4 default fields', description: 'Available CMS/store fields.' },
    { name: 'onChange', type: '(fieldId: string | null) => void', defaultValue: 'undefined', description: 'Fired when bound field changes or unbinds.' },
  ],
};

export default docs;
