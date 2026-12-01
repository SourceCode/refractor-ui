export const docs = {
  name: 'LoopFrameDisposalBar',
  displayName: 'Loop Frame Disposal Bar',
  group: 'Frame Animation, History & Automation',
  category: 'frame-animation-automation',
  keywords: ['loop', 'disposal', 'gif', 'apng', 'webp', 'export', 'repeat', 'frame'],
  usage: {
    description:
      'Compact frame-strip controls for setting playback repetition (once, 3-times, forever, custom), per-frame disposal method (automatic, do-not-dispose, dispose), and export format badge (GIF, APNG, WebP).',
    bestPractices: [
      {
        guidance: true,
        description:
          'Reveal the numeric loop count input only when Custom repetition is selected to keep the strip compact.',
      },
    ],
    accessibility: [
      {
        name: 'Explicitly Labeled Loop, Disposal, and Format Controls',
        criterion: '4.1.2 Name, Role, Value',
        requirement:
          'Each select input has an aria-label and export format pills expose aria-pressed inside a named group.',
        description:
          'Users can configure export semantics and frame disposal modes quickly via keyboard navigation.',
      },
    ],
  },
  props: [
    {
      name: 'value',
      type: 'Partial<LoopFrameDisposalState>',
      defaultValue: 'undefined',
      description: 'Controlled values for loop mode, custom loop count, disposal, and export format.',
    },
    {
      name: 'defaultLoopMode',
      type: 'LoopMode',
      defaultValue: "'forever'",
      description: 'Initial playback repetition mode.',
    },
    {
      name: 'defaultCustomLoopCount',
      type: 'number',
      defaultValue: '5',
      description: 'Initial loop count used when custom repetition is active.',
    },
    {
      name: 'defaultDisposalMethod',
      type: 'FrameDisposalMethod',
      defaultValue: "'automatic'",
      description: 'Initial per-frame disposal method.',
    },
    {
      name: 'defaultExportFormat',
      type: 'AnimationExportFormat',
      defaultValue: "'GIF'",
      description: 'Initial export format badge selection.',
    },
    {
      name: 'onChange',
      type: '(state: LoopFrameDisposalState) => void',
      defaultValue: 'undefined',
      description: 'Callback fired whenever any bar control changes.',
    },
  ],
  examples: [`<LoopFrameDisposalBar />`],
};
