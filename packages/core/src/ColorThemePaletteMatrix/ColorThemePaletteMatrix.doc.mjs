export const docs = {
  name: 'ColorThemePaletteMatrix',
  displayName: 'Color Theme Palette Matrix',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['palette', 'color', 'theme', 'matrix', 'swatches', 'section-theme', 'site-styles'],
  usage: {
    description:
      '5-color core palette swatch matrix generating coordinated light, dark, and bright accent section themes with per-section assignment.',
    bestPractices: [
      { guidance: true, description: 'Drive every swatch and generated section theme from `--prism-*` CSS custom properties for zero-runtime theme cascade.' },
      { guidance: false, description: 'Hardcode raw hex values in component JSX; bind palette slots to semantic tokens.' },
    ],
    accessibility: [
      {
        name: 'Pressed Swatch & Section Theme Buttons',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Every palette swatch and section theme card exposes `aria-pressed` and a descriptive label.',
        description: 'Ensures keyboard and screen-reader users can inspect and assign section color themes.',
      },
    ],
  },
  props: [
    { name: 'swatches', type: 'ReadonlyArray<PaletteSwatchSlot>', defaultValue: '5 prism token swatches', description: 'Core 5-color palette slots.' },
    { name: 'activeThemeId', type: "'lightest' | 'light' | 'bright' | 'dark' | 'darkest'", defaultValue: "'lightest'", description: 'Controlled active section theme.' },
    { name: 'onAssignTheme', type: '(themeId: SectionColorThemeId) => void', defaultValue: 'undefined', description: 'Fired when a section theme is assigned.' },
    { name: 'onSelectSwatch', type: '(swatch: PaletteSwatchSlot) => void', defaultValue: 'undefined', description: 'Fired when a core swatch is selected.' },
  ],
};

export default docs;
