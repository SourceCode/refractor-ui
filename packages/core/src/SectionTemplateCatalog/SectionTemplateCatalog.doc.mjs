export const docs = {
  name: 'SectionTemplateCatalog',
  displayName: 'Section Template Catalog',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['section', 'template', 'catalog', 'gallery', 'hero', 'pricing', 'faq', 'newsletter'],
  usage: {
    description:
      'Categorized visual gallery of ready-made page bands (Hero, Feature Grid, Testimonials, Pricing, Newsletter, Contact, FAQ) with one-click insertion.',
    bestPractices: [
      { guidance: true, description: 'Provide clear column metadata and concise descriptions so editors pick the right layout band quickly.' },
      { guidance: false, description: 'Auto-insert a template on category tab switch; require an explicit Insert click.' },
    ],
    accessibility: [
      {
        name: 'Category Tablist & Descriptive Insert Buttons',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Category filters expose `role="tablist"` / `role="tab"` with `aria-selected`.',
        description: 'Ensures keyboard-friendly browsing across all section template categories.',
      },
    ],
  },
  props: [
    { name: 'templates', type: 'ReadonlyArray<SectionTemplateItem>', defaultValue: '7 built-in bands', description: 'Section template definitions.' },
    { name: 'onSelectTemplate', type: '(template: SectionTemplateItem) => void', defaultValue: 'undefined', description: 'Fired when Insert is clicked on a template card.' },
  ],
};

export default docs;
