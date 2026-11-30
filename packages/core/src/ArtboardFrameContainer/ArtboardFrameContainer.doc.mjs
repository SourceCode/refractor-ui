export const docs = {
  name: 'ArtboardFrameContainer',
  displayName: 'Artboard / Frame Container',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['artboard', 'frame', 'aspect-ratio', '16:9', '4:3', 'A4', 'mobile', 'slide', 'export'],
  usage: {
    description:
      'Named spatial frame boundary supporting standard aspect-ratio presets (`16:9`, `4:3`, `A4`, `Mobile`) plus quick Slide Presentation and Frame Export actions.',
    bestPractices: [
      { guidance: true, description: 'Use `16:9` frames for presentation decks and `Mobile` frames for responsive flow walkthroughs.' },
      { guidance: false, description: 'Do not clip nested canvas widgets inside fixed heights without allowing aspect scaling.' },
    ],
    accessibility: [
      {
        name: 'Aspect Ratio Radio Group & Action Labels',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Uses `role="radiogroup"` for aspect presets and explicitly labeled Slide and Export action buttons.',
        description: 'Ensures keyboard and screen-reader users can inspect and switch frame proportions.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Frame 01 — Product Strategy'", description: 'Frame header title.' },
    { name: 'aspectPreset', type: "'16:9' | '4:3' | 'A4' | 'Mobile'", defaultValue: 'undefined', description: 'Controlled aspect preset.' },
    { name: 'defaultAspectPreset', type: "'16:9' | '4:3' | 'A4' | 'Mobile'", defaultValue: "'16:9'", description: 'Initial uncontrolled aspect preset.' },
    { name: 'onAspectPresetChange', type: '(preset: ArtboardAspectPreset) => void', defaultValue: 'undefined', description: 'Fired when aspect preset changes.' },
    { name: 'onPresentSlide', type: '() => void', defaultValue: 'undefined', description: 'Fired when Slide button is clicked.' },
    { name: 'onExportFrame', type: '(preset: ArtboardAspectPreset) => void', defaultValue: 'undefined', description: 'Fired when Export button is clicked.' },
    { name: 'children', type: 'ReactNode', defaultValue: 'undefined', description: 'Content inside the artboard boundary.' },
  ],
  examples: [`<ArtboardFrameContainer title="Launch Deck — Slide 1" defaultAspectPreset="16:9" />`],
};

export default docs;
