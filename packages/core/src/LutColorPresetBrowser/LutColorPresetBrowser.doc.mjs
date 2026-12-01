export const docs = {
  name: 'LutColorPresetBrowser',
  displayName: 'LUT Color Preset Browser',
  group: 'Color, Hue, Saturation & Tonal Adjustment',
  category: 'color-tonal-adjustment',
  keywords: ['lut', 'cube', 'preset', 'color-grading', 'film', 'intensity', 'opacity', 'browser'],
  usage: {
    description:
      'Scrollable strip of live-rendered .cube LUT and color adjustment preset thumbnail cards with active selection and a 0–100% Intensity / Opacity slider.',
    bestPractices: [
      { guidance: true, description: 'Dial LUT intensity between 40% and 75% for subtle cinematic grading without clipping skin tones.' },
    ],
    accessibility: [
      {
        name: 'Listbox Selection & Intensity Control',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Preset cards use role="option" with aria-selected inside role="listbox", paired with an explicitly labeled intensity slider',
        description: 'Screen readers announce the selected .cube LUT preset and its blend intensity.',
      },
    ],
  },
  props: [
    { name: 'presets', type: 'ReadonlyArray<LutPresetItem>', defaultValue: '6 default .cube LUTs', description: 'List of LUT preset cards.' },
    { name: 'activePresetId', type: 'string', defaultValue: 'undefined', description: 'Controlled active preset identifier.' },
    { name: 'intensity', type: 'number', defaultValue: 'undefined', description: 'Controlled LUT blend intensity (0..100).' },
    { name: 'onChange', type: '(next: LutBrowserSelection) => void', defaultValue: 'undefined', description: 'Fired when active preset or intensity changes.' },
  ],
  examples: [`<LutColorPresetBrowser />`],
};
