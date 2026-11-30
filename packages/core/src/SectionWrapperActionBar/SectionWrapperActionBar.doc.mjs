export const docs = {
  name: 'SectionWrapperActionBar',
  displayName: 'Section Wrapper Action Bar',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['section', 'wrapper', 'action-bar', 'reorder', 'duplicate', 'reusable', 'height'],
  usage: {
    description:
      'Optical-glass section frame with a compact action bar to move a section up or down, duplicate, save as a reusable template, adjust S/M/L height presets, or open section settings.',
    bestPractices: [
      { guidance: true, description: 'Disable `canMoveUp` on the first section and `canMoveDown` on the last section to prevent invalid reorder actions.' },
      { guidance: false, description: 'Nest multiple SectionWrapperActionBar frames inside each other.' },
    ],
    accessibility: [
      {
        name: 'Labeled Action Toolbar & Height Toggle Group',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Icon buttons include explicit `aria-label` attributes and height presets expose `aria-pressed`.',
        description: 'Ensures keyboard and screen-reader users can reorder, duplicate, and configure sections effortlessly.',
      },
    ],
  },
  props: [
    { name: 'sectionTitle', type: 'string', defaultValue: "'Hero Banner Section'", description: 'Section title displayed in the frame header.' },
    { name: 'sectionHeight', type: "'S' | 'M' | 'L'", defaultValue: "'M'", description: 'Controlled section height preset.' },
    { name: 'onSectionHeightChange', type: "(height: 'S' | 'M' | 'L') => void", defaultValue: 'undefined', description: 'Fired when height preset changes.' },
    { name: 'canMoveUp', type: 'boolean', defaultValue: 'true', description: 'Whether Move Up is enabled.' },
    { name: 'canMoveDown', type: 'boolean', defaultValue: 'true', description: 'Whether Move Down is enabled.' },
    { name: 'onMoveUp', type: '() => void', defaultValue: 'undefined', description: 'Fired when Move Up is clicked.' },
    { name: 'onMoveDown', type: '() => void', defaultValue: 'undefined', description: 'Fired when Move Down is clicked.' },
    { name: 'onDuplicate', type: '() => void', defaultValue: 'undefined', description: 'Fired when Duplicate is clicked.' },
    { name: 'onSaveReusable', type: '() => void', defaultValue: 'undefined', description: 'Fired when Save Reusable is clicked.' },
    { name: 'onOpenSettings', type: '() => void', defaultValue: 'undefined', description: 'Fired when Settings is clicked.' },
  ],
};

export default docs;
