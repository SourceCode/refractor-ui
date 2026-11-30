export const docs = {
  name: 'AnchorDockSelector',
  displayName: 'Anchor & Dock Visual Selector',
  group: 'Visual Form Designers & Component Configuration',
  category: 'visual-form-designers',
  keywords: ['anchor', 'dock', 'layout', 'pin', 'fill', 'resize', 'form-designer'],
  usage: {
    description:
      'Miniature box diagram with clickable top/bottom/left/right anchor arms paired with Dock edge/fill buttons (`none`, `top`, `bottom`, `left`, `right`, `fill`) to configure how a component resizes or pins inside its parent container.',
    bestPractices: [
      { guidance: true, description: 'Use inside `ObjectPropertyGrid` or a layout inspector panel for instant visual pin configuration.' },
      { guidance: false, description: 'Clarify when `dock !== "none"` overrides individual anchor arms in your layout engine.' },
    ],
    accessibility: [
      {
        name: 'Labeled Anchor Arms & Pressed Dock Buttons',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Labels every directional arm (`Anchor top/right/bottom/left`) with `aria-pressed` toggle semantics.',
        description: 'Fully keyboard-operable without needing visual hit-testing.',
      },
    ],
  },
  props: [
    { name: 'anchors', type: "ReadonlyArray<'top' | 'right' | 'bottom' | 'left'>", defaultValue: 'required', description: 'Active pinned anchor edges.' },
    { name: 'onAnchorsChange', type: '(next: AnchorEdge[]) => void', defaultValue: 'required', description: 'Fired when anchor edges toggle.' },
    { name: 'dock', type: "'none' | 'top' | 'bottom' | 'left' | 'right' | 'fill'", defaultValue: 'required', description: 'Active dock mode.' },
    { name: 'onDockChange', type: '(next: DockMode) => void', defaultValue: 'required', description: 'Fired when dock mode changes.' },
  ],
};
