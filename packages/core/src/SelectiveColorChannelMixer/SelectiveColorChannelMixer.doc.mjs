export const docs = {
  name: 'SelectiveColorChannelMixer',
  displayName: 'Selective Color Channel Mixer',
  group: 'Color, Hue, Saturation & Tonal Adjustment',
  category: 'color-tonal-adjustment',
  keywords: ['selective-color', 'channel-mixer', 'cmyk', 'rgb', 'monochrome', 'ink', 'color-family'],
  usage: {
    description:
      'Precision ink-and-channel panel adjusting CMYK or RGB component percentages inside isolated color families (Reds, Yellows, Greens, Cyans, Blues, Magentas, Whites, Neutrals, Blacks) plus a Monochrome mix toggle.',
    bestPractices: [
      { guidance: true, description: 'Switch to Monochrome mode when sculpting black-and-white contrast from individual RGB or CMYK channel weights.' },
    ],
    accessibility: [
      {
        name: 'Explicit Channel & Family Controls',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Color family selector, CMYK/RGB mode toggles, Monochrome checkbox, and every channel percentage slider expose explicit labels',
        description: 'Assistive technology clearly identifies the isolated color family and active channel percentages.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'SelectiveColorMixerValue', defaultValue: 'undefined', description: 'Controlled selective color mixer state.' },
    { name: 'defaultValue', type: 'Partial<SelectiveColorMixerValue>', defaultValue: 'DEFAULT_SELECTIVE_COLOR', description: 'Initial uncontrolled state.' },
    { name: 'onChange', type: '(next: SelectiveColorMixerValue) => void', defaultValue: 'undefined', description: 'Fired when family, mode, monochrome, or channel percentage changes.' },
  ],
  examples: [`<SelectiveColorChannelMixer />`],
};
