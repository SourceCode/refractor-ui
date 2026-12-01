export const docs = {
  name: 'ColorBalanceSplitToning',
  displayName: 'Color Balance Split Toning',
  group: 'Color, Hue, Saturation & Tonal Adjustment',
  category: 'color-tonal-adjustment',
  keywords: ['color-balance', 'split-toning', 'cyan', 'red', 'magenta', 'green', 'yellow', 'blue', 'luminosity'],
  usage: {
    description:
      'Three opposing color-axis sliders (Cyan ↔ Red, Magenta ↔ Green, Yellow ↔ Blue, -100..100) scoped by a Shadows / Midtones / Highlights selector with a Preserve Luminosity toggle.',
    bestPractices: [
      { guidance: true, description: 'Keep Preserve Luminosity enabled during split-toning to avoid unintended exposure shifts.' },
    ],
    accessibility: [
      {
        name: 'Scoped Tonal Balance Controls',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Tonal scope buttons expose aria-pressed and each opposing color axis slider has a descriptive aria-label',
        description: 'Assistive technology announces the active tonal scope and opposing color balance offsets.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'ColorBalanceValue', defaultValue: 'undefined', description: 'Controlled color balance state.' },
    { name: 'defaultValue', type: 'Partial<ColorBalanceValue>', defaultValue: 'DEFAULT_COLOR_BALANCE', description: 'Initial uncontrolled color balance state.' },
    { name: 'onChange', type: '(next: ColorBalanceValue) => void', defaultValue: 'undefined', description: 'Fired when any balance slider, scope, or luminosity option changes.' },
  ],
  examples: [`<ColorBalanceSplitToning />`],
};
