export const docs = {
  name: 'TabOrderOverlay',
  displayName: 'Tab-Order Visual Overlay',
  group: 'Visual Form Designers & Component Configuration',
  category: 'visual-form-designers',
  keywords: ['tab-order', 'focus-order', 'designer', 'badges', 'keyboard', 'a11y'],
  usage: {
    description:
      'Toggleable designer mode stamping clickable numeric sequence badges (`1, 2, 3…`) onto every control on a form so developers can define keyboard focus order visually.',
    bestPractices: [
      { guidance: true, description: 'Click controls in natural top-to-bottom reading order to stamp sequential focus indices cleanly.' },
      { guidance: false, description: 'Do not leave `active={true}` enabled in end-user production mode; reserve for visual form design mode.' },
    ],
    accessibility: [
      {
        name: 'Visual Focus-Order Authoring',
        criterion: '2.4.3 Focus Order',
        requirement: 'Helps developers verify and assign logical sequential keyboard tab order visually.',
        description: 'Prevents erratic focus jumps in complex forms.',
      },
    ],
  },
  props: [
    { name: 'controls', type: 'ReadonlyArray<TabOrderControlItem>', defaultValue: 'required', description: 'Controls with assigned tab-order numbers.' },
    { name: 'active', type: 'boolean', defaultValue: 'true', description: 'Toggles the clickable badge overlay.' },
    { name: 'onOrderChange', type: '(next: TabOrderControlItem[]) => void', defaultValue: 'undefined', description: 'Fired when a control receives a new sequence index.' },
  ],
};
