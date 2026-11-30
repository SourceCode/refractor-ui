export const docs = {
  name: 'TypographyPairingPicker',
  displayName: 'Typography Pairing Picker',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['typography', 'fonts', 'pairing', 'scale', 'line-height', 'letter-spacing', 'site-styles'],
  usage: {
    description:
      'Global type inspector combining curated heading/body font pairings with live specimen preview and base size, line-height, letter-spacing, and scale sliders.',
    bestPractices: [
      { guidance: true, description: 'Provide curated heading/body pairings so non-designers achieve balanced typographic hierarchy immediately.' },
      { guidance: false, description: 'Allow base body font sizes below 12px where legibility degrades on mobile viewports.' },
    ],
    accessibility: [
      {
        name: 'Radio Group Pairings & Labeled Range Sliders',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Pairings use `role="radiogroup"` / `role="radio"` and every slider carries an explicit `aria-label`.',
        description: 'Ensures full keyboard control over global typography parameters.',
      },
    ],
  },
  props: [
    { name: 'pairings', type: 'ReadonlyArray<FontPairingOption>', defaultValue: '3 curated pairings', description: 'Available heading/body font pairings.' },
    { name: 'value', type: 'TypographyScaleConfig', defaultValue: 'undefined', description: 'Controlled typography configuration.' },
    { name: 'onChange', type: '(next: TypographyScaleConfig) => void', defaultValue: 'undefined', description: 'Fired when pairing or slider values change.' },
  ],
};

export default docs;
