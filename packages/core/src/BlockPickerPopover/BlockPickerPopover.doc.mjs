export const docs = {
  name: 'BlockPickerPopover',
  displayName: 'Block Picker Popover',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['block-picker', 'popover', 'widgets', 'add-block', 'heading', 'accordion', 'embed'],
  usage: {
    description:
      'Searchable widget grid (Heading, Rich Text, Image, Video, Button, Form, Map, Embed, Spacer, Accordion) triggered from an `+ Add Block` button.',
    bestPractices: [
      { guidance: true, description: 'Focus the search field when opened via keyboard so power users can filter and insert blocks rapidly.' },
      { guidance: false, description: 'Display raw technical IDs instead of human-friendly widget labels and categories.' },
    ],
    accessibility: [
      {
        name: 'Expandable Trigger & Searchable Widget Dialog',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Trigger exposes `aria-expanded`, popover container uses `role="dialog"`, and search input has an explicit `aria-label`.',
        description: 'Ensures effortless keyboard discovery of all 10 built-in widget types.',
      },
    ],
  },
  props: [
    { name: 'open', type: 'boolean', defaultValue: 'undefined', description: 'Controlled popover open state.' },
    { name: 'defaultOpen', type: 'boolean', defaultValue: 'true', description: 'Initial open state when uncontrolled.' },
    { name: 'onOpenChange', type: '(open: boolean) => void', defaultValue: 'undefined', description: 'Fired when popover opens or closes.' },
    { name: 'widgets', type: 'ReadonlyArray<BlockWidgetOption>', defaultValue: '10 default widgets', description: 'Available block widgets.' },
    { name: 'onSelectBlock', type: '(widget: BlockWidgetOption) => void', defaultValue: 'undefined', description: 'Fired when a widget tile is clicked.' },
  ],
};

export default docs;
