export const docs = {
  name: 'GroupBoxFrame',
  displayName: 'Group Box (Titled Fieldset Frame)',
  group: 'Property Sheets & Classic Configuration Dialogs',
  category: 'property-sheets-dialogs',
  keywords: ['group-box', 'fieldset', 'legend', 'frame', 'cluster', 'dialog', 'form'],
  usage: {
    description:
      'Thin bordered optical `<fieldset>` with an inset top-left `<legend>` title used to visually cluster related checkboxes, radio buttons, and parameters inside dense dialog boxes.',
    bestPractices: [
      { guidance: true, description: 'Use concise 1–3 word titles so the inset legend breaks the top border cleanly.' },
      { guidance: false, description: 'Avoid nesting `GroupBoxFrame` inside another `GroupBoxFrame`; use section headings or tabs instead.' },
    ],
    accessibility: [
      {
        name: 'Native Fieldset & Legend Grouping',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Renders semantic `<fieldset>` + `<legend>` so screen readers announce the group title for nested controls.',
        description: 'Native HTML disabled propagation disables all nested inputs cleanly.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: 'required', description: 'Inset top-left legend title.' },
    { name: 'description', type: 'string', defaultValue: 'undefined', description: 'Optional helper text inside the frame.' },
    { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables all nested native inputs.' },
  ],
};
