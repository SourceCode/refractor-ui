export const docs = {
  name: 'LevelsBlackWhiteSlider',
  displayName: 'Levels Black White Slider',
  group: 'Color, Hue, Saturation & Tonal Adjustment',
  category: 'color-tonal-adjustment',
  keywords: ['levels', 'histogram', 'shadows', 'midtones', 'highlights', 'black-point', 'white-point', 'tonal'],
  usage: {
    description:
      'Compact tonal histogram SVG paired with 3 input range sliders (Shadows 0..250, Midtones 0.1..9.99, Highlights 5..255) and 2 output-clamp sliders (Black Point 0..255, White Point 0..255).',
    bestPractices: [
      { guidance: true, description: 'Use output clamp sliders to prevent crushed blacks or clipped highlights when targeting print or SDR displays.' },
    ],
    accessibility: [
      {
        name: 'Accessible Histogram & Range Sliders',
        criterion: '1.1.1 Non-text Content',
        requirement: 'The histogram SVG exposes role="img" and aria-label, and all five tonal sliders have explicit labels',
        description: 'Screen-reader users can inspect and adjust every input and output level point accurately.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'LevelsValue', defaultValue: 'undefined', description: 'Controlled levels state.' },
    { name: 'defaultValue', type: 'Partial<LevelsValue>', defaultValue: 'DEFAULT_LEVELS_VALUE', description: 'Initial uncontrolled levels state.' },
    { name: 'histogram', type: 'ReadonlyArray<number>', defaultValue: '32-bin sample', description: 'Normalized 0..1 histogram bucket heights.' },
    { name: 'onChange', type: '(next: LevelsValue) => void', defaultValue: 'undefined', description: 'Fired when any level slider changes.' },
  ],
  examples: [`<LevelsBlackWhiteSlider />`],
};
