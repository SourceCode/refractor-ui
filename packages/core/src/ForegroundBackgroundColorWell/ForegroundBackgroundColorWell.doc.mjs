export const docs = {
  name: 'ForegroundBackgroundColorWell',
  displayName: 'Foreground Background Color Well',
  group: 'Color, Hue, Saturation & Tonal Adjustment',
  category: 'color-tonal-adjustment',
  keywords: ['foreground', 'background', 'color-well', 'swatch', 'swap', 'reset', 'tool-dock'],
  usage: {
    description:
      'Classic overlapping dual-swatch tile on a tool dock with active swatch selector, one-click Swap button, and miniature Reset to Black/White button.',
    bestPractices: [
      { guidance: true, description: 'Bind keyboard shortcuts X (Swap) and D (Default Black/White) in the host canvas shell to complement the dock buttons.' },
    ],
    accessibility: [
      {
        name: 'Dual Swatch Selection State',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Foreground and background swatches expose aria-pressed and descriptive tone names, while Swap and Reset buttons have explicit aria-labels',
        description: 'Screen readers announce which swatch slot is active and the current foreground/background tones.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'ColorWellState', defaultValue: 'undefined', description: 'Controlled foreground/background swatch state.' },
    { name: 'defaultValue', type: 'Partial<ColorWellState>', defaultValue: 'DEFAULT_COLOR_WELL', description: 'Initial uncontrolled swatch state.' },
    { name: 'onChange', type: '(next: ColorWellState) => void', defaultValue: 'undefined', description: 'Fired when active slot, swap, or black/white reset occurs.' },
  ],
  examples: [`<ForegroundBackgroundColorWell />`],
};
