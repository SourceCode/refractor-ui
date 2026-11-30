export const docs = {
  name: 'ComponentToolboxPalette',
  displayName: 'Component Toolbox / Widget Palette',
  group: 'Visual Form Designers & Component Configuration',
  category: 'visual-form-designers',
  keywords: ['toolbox', 'palette', 'widgets', 'draggable', 'form-designer', 'drawer'],
  usage: {
    description:
      'Collapsible, categorized vertical drawer of draggable UI controls and utilities that developers drag or click to insert onto a visual form canvas.',
    bestPractices: [
      { guidance: true, description: 'Support both drag-and-drop and click-to-insert (`onSelectWidget`) so keyboard users can place controls effortlessly.' },
      { guidance: false, description: 'Avoid flat uncategorized lists above 12 controls; group by Common Controls, Containers, and Data.' },
    ],
    accessibility: [
      {
        name: 'Collapsible Disclosure Groups & Keyboard Insert',
        criterion: '2.1.1 Keyboard',
        requirement: 'Uses `aria-expanded` on category headers and native `<button>` triggers for every control item.',
        description: 'Ensures full keyboard discoverability alongside HTML5 drag.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Toolbox'", description: 'Palette heading.' },
    { name: 'items', type: 'ReadonlyArray<ToolboxWidgetItem>', defaultValue: 'required', description: 'Categorized draggable control definitions.' },
    { name: 'onSelectWidget', type: '(item: ToolboxWidgetItem) => void', defaultValue: 'undefined', description: 'Fired when a widget is clicked to insert.' },
  ],
};
