export const docs = {
  name: 'FloatingBlockToolbar',
  displayName: 'Floating Block Toolbar',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['toolbar', 'floating', 'block', 'align', 'fit', 'fill', 'z-index', 'duplicate'],
  usage: {
    description:
      'Compact contextual pill floating above a selected block with text alignment (left/center/right), Fit vs Fill sizing, bring-forward/send-backward layering, duplicate, and delete actions.',
    bestPractices: [
      { guidance: true, description: 'Anchor above the selected block bounding box so editors can adjust layout without opening the sidebar.' },
      { guidance: false, description: 'Overload the floating pill with rarely used settings; keep deep controls in the inspector.' },
    ],
    accessibility: [
      {
        name: 'ARIA Toolbar & Pressed State Groups',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `role="toolbar"` with grouped `aria-pressed` alignment and sizing buttons plus labeled icon buttons.',
        description: 'Provides clear keyboard navigation and state announcements.',
      },
    ],
  },
  props: [
    { name: 'blockLabel', type: 'string', defaultValue: "'Hero Image'", description: 'Name of the active block.' },
    { name: 'align', type: "'left' | 'center' | 'right'", defaultValue: "'left'", description: 'Controlled text alignment.' },
    { name: 'onAlignChange', type: "(align: 'left' | 'center' | 'right') => void", defaultValue: 'undefined', description: 'Fired when alignment changes.' },
    { name: 'sizing', type: "'fit' | 'fill'", defaultValue: "'fit'", description: 'Controlled Fit vs Fill mode.' },
    { name: 'onSizingChange', type: "(sizing: 'fit' | 'fill') => void", defaultValue: 'undefined', description: 'Fired when sizing mode changes.' },
    { name: 'onBringForward', type: '() => void', defaultValue: 'undefined', description: 'Fired on Bring Forward.' },
    { name: 'onSendBackward', type: '() => void', defaultValue: 'undefined', description: 'Fired on Send Backward.' },
    { name: 'onDuplicate', type: '() => void', defaultValue: 'undefined', description: 'Fired on Duplicate.' },
    { name: 'onDelete', type: '() => void', defaultValue: 'undefined', description: 'Fired on Delete.' },
  ],
};

export default docs;
