export const docs = {
  name: 'HueSaturationRangePanel',
  displayName: 'Hue Saturation Range Panel',
  group: 'Color, Hue, Saturation & Tonal Adjustment',
  category: 'color-tonal-adjustment',
  keywords: ['hue', 'saturation', 'lightness', 'hsl', 'spectrum', 'eyedropper', 'falloff', 'color-range'],
  usage: {
    description:
      'Precision HSL adjustment panel with Hue (-180..180), Saturation (-100..100), and Lightness (-100..100) sliders, primary color-range swatches with split before/after preview, eyedropper range sampler toggle, and dual-spectrum hue range controls with falloff and range inversion.',
    bestPractices: [
      { guidance: true, description: 'Use the eyedropper range sampler and falloff slider to isolate skin tones or foliage without harsh banding.' },
    ],
    accessibility: [
      {
        name: 'Explicit Slider & Toggle Labels',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'All HSL and range sliders have explicit aria-labels and sampler/invert toggles expose aria-pressed',
        description: 'Screen readers announce every tonal adjustment channel and active range state clearly.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'HueSaturationValue', defaultValue: 'undefined', description: 'Controlled HSL adjustment state.' },
    { name: 'defaultValue', type: 'Partial<HueSaturationValue>', defaultValue: 'DEFAULT_HUE_SATURATION', description: 'Initial uncontrolled state.' },
    { name: 'onChange', type: '(next: HueSaturationValue) => void', defaultValue: 'undefined', description: 'Fired when any HSL or range value changes.' },
  ],
  examples: [`<HueSaturationRangePanel />`],
};
