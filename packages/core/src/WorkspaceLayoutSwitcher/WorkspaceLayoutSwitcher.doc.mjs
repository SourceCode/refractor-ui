export const docs = {
  name: 'WorkspaceLayoutSwitcher',
  displayName: 'Workspace Layout Switcher',
  group: 'Dynamic Tool & Contextual Configuration',
  category: 'tool-configuration',
  keywords: ['workspace', 'layout', 'preset', 'essentials', 'painting', 'motion', 'diagramming', 'shortcuts'],
  usage: {
    description:
      'Top-right preset dropdown (Essentials, Painting, Motion, Diagramming, Custom) displaying active docked panels, toolbars, and keyboard shortcut profile with Save Custom and Reset Layout actions.',
    bestPractices: [
      { guidance: true, description: 'Always surface which docked panels and shortcut profile are active before the user switches presets.' },
    ],
    accessibility: [
      {
        name: 'Status Feedback & Explicit Selector Label',
        criterion: '4.1.3 Status Messages',
        requirement: 'Preset selector has an explicit aria-label and Save/Reset confirmations render inside role="status"',
        description: 'Screen readers announce layout save and reset confirmations without moving focus.',
      },
    ],
  },
  props: [
    { name: 'activePreset', type: "'Essentials' | 'Painting' | 'Motion' | 'Diagramming' | 'Custom'", defaultValue: 'undefined', description: 'Controlled active workspace preset.' },
    { name: 'defaultPreset', type: "'Essentials' | 'Painting' | 'Motion' | 'Diagramming' | 'Custom'", defaultValue: "'Essentials'", description: 'Initial uncontrolled preset.' },
    { name: 'onPresetChange', type: '(preset: WorkspacePresetId) => void', defaultValue: 'undefined', description: 'Fired when the workspace preset changes.' },
    { name: 'onSaveCustom', type: '(config: WorkspacePresetConfig) => void', defaultValue: 'undefined', description: 'Fired when Save Custom is clicked.' },
    { name: 'onResetLayout', type: '(preset: WorkspacePresetId) => void', defaultValue: 'undefined', description: 'Fired when Reset Layout is clicked.' },
  ],
  examples: [`<WorkspaceLayoutSwitcher defaultPreset="Painting" />`],
};
