export const docs = {
  name: 'ColorHarmonySpectrumWheel',
  displayName: 'Color Harmony Spectrum Wheel',
  group: 'Color, Hue, Saturation & Tonal Adjustment',
  category: 'color-tonal-adjustment',
  keywords: ['color-wheel', 'harmony', 'complementary', 'analogous', 'triadic', 'split-complementary', 'hue'],
  usage: {
    description:
      'Interactive HSV/HSL spectrum wheel SVG with base hue rotation slider and rule-locked harmonic arms (Complementary, Analogous, Triadic, Split-Complementary) that rotate together and display computed hue angles.',
    bestPractices: [
      { guidance: true, description: 'Use Split-Complementary or Analogous rules to build high-contrast accents without clashing saturation.' },
    ],
    accessibility: [
      {
        name: 'Accessible Spectrum Wheel & Angle Readout',
        criterion: '1.1.1 Non-text Content',
        requirement: 'The spectrum wheel SVG exposes role="img" summarizing the active harmony rule and computed hue angles, complemented by explicit angle chips',
        description: 'Users can read and adjust exact harmonic hue angles with keyboard controls alone.',
      },
    ],
  },
  props: [
    { name: 'baseHue', type: 'number', defaultValue: 'undefined', description: 'Controlled base hue angle (0..359).' },
    { name: 'defaultHue', type: 'number', defaultValue: '210', description: 'Initial uncontrolled base hue angle.' },
    { name: 'rule', type: "'Complementary' | 'Analogous' | 'Triadic' | 'Split-Complementary'", defaultValue: 'undefined', description: 'Controlled harmony rule.' },
    { name: 'defaultRule', type: 'HarmonyRule', defaultValue: "'Triadic'", description: 'Initial uncontrolled harmony rule.' },
    { name: 'onChange', type: '(next: ColorHarmonyValue) => void', defaultValue: 'undefined', description: 'Fired when base hue or harmony rule changes.' },
  ],
  examples: [`<ColorHarmonySpectrumWheel defaultHue={210} defaultRule="Triadic" />`],
};
