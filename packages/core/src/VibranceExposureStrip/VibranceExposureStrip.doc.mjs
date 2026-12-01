export const docs = {
  name: 'VibranceExposureStrip',
  displayName: 'Vibrance Exposure Strip',
  group: 'Color, Hue, Saturation & Tonal Adjustment',
  category: 'color-tonal-adjustment',
  keywords: ['vibrance', 'exposure', 'offset', 'gamma', 'temperature', 'tint', 'skin-tone', 'double-click-reset'],
  usage: {
    description:
      'Grouped perceptual sliders for Exposure, Offset, Gamma, Temperature, Tint, and skin-tone-safe Vibrance where double-clicking any slider resets that control to its default neutral value.',
    bestPractices: [
      { guidance: true, description: 'Use double-click reset on individual sliders to A/B test exposure and white balance changes rapidly.' },
    ],
    accessibility: [
      {
        name: 'Per-Slider Labeling & Reset Hint',
        criterion: '3.3.2 Labels or Instructions',
        requirement: 'Every perceptual slider carries an explicit aria-label, formatted readout, and visible double-click reset hint',
        description: 'Users understand both the active value and how to reset individual or all controls.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'VibranceExposureValue', defaultValue: 'undefined', description: 'Controlled exposure and vibrance state.' },
    { name: 'defaultValue', type: 'Partial<VibranceExposureValue>', defaultValue: 'DEFAULT_VIBRANCE_EXPOSURE', description: 'Initial uncontrolled state.' },
    { name: 'onChange', type: '(next: VibranceExposureValue) => void', defaultValue: 'undefined', description: 'Fired on slider change or double-click reset.' },
  ],
  examples: [`<VibranceExposureStrip />`],
};
