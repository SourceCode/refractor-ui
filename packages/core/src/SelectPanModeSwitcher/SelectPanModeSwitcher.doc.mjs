export const docs = {
  name: 'SelectPanModeSwitcher',
  displayName: 'Select / Pan Mode Switcher',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['select', 'pan', 'hand', 'pointer', 'spacebar', 'canvas', 'mode'],
  usage: {
    description:
      'Quick toggle pill switching between Pointer (Select) and Hand (Pan) interaction modes, with a live Spacebar hold-to-pan temporary override cue.',
    bestPractices: [
      { guidance: true, description: 'Keep `enableSpacebarPan` enabled so designers can momentarily pan without losing their active selection tool.' },
      { guidance: false, description: 'Do not hijack Spacebar events while typing inside an input or textarea.' },
    ],
    accessibility: [
      {
        name: 'Toggle Group & Pressed Semantics',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `aria-pressed` on Select and Pan buttons and ignores Spacebar when focused inside text inputs.',
        description: 'Ensures assistive technologies announce the active interaction mode accurately.',
      },
    ],
  },
  props: [
    { name: 'mode', type: "'select' | 'pan'", defaultValue: 'undefined', description: 'Controlled interaction mode.' },
    { name: 'defaultMode', type: "'select' | 'pan'", defaultValue: "'select'", description: 'Initial uncontrolled interaction mode.' },
    { name: 'onModeChange', type: '(mode: CanvasInteractionMode) => void', defaultValue: 'undefined', description: 'Fired when active mode changes.' },
    { name: 'enableSpacebarPan', type: 'boolean', defaultValue: 'true', description: 'Enables Spacebar hold-to-pan temporary cue.' },
  ],
  examples: [`<SelectPanModeSwitcher defaultMode="select" />`],
};

export default docs;
