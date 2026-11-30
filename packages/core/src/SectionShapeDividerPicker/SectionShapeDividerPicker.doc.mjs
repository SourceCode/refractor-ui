export const docs = {
  name: 'SectionShapeDividerPicker',
  displayName: 'Section Shape Divider Picker',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['shape-divider', 'wave', 'diagonal', 'curve', 'notch', 'svg', 'section-edge'],
  usage: {
    description:
      'Visual selector for top and bottom section edges (wave, diagonal, curve, notch) with live SVG preview, height, horizontal flip, and stroke width controls.',
    bestPractices: [
      { guidance: true, description: 'Always include `viewBox` and `prism-contain-box` on decorative SVG section dividers so they scale crisply across viewports.' },
      { guidance: false, description: 'Use extreme divider heights on small mobile viewports where content gets pushed below the fold.' },
    ],
    accessibility: [
      {
        name: 'Pressed Shape & Edge Selectors',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Edge, shape, and flip toggles expose `aria-pressed` while height and stroke sliders provide explicit `aria-label` attributes.',
        description: 'Ensures keyboard and screen-reader users can configure section edge dividers cleanly.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'SectionShapeDividerConfig', defaultValue: 'undefined', description: 'Controlled divider configuration.' },
    { name: 'defaultValue', type: 'SectionShapeDividerConfig', defaultValue: 'bottom / wave / 48px', description: 'Initial config when uncontrolled.' },
    { name: 'onChange', type: '(next: SectionShapeDividerConfig) => void', defaultValue: 'undefined', description: 'Fired when divider parameters change.' },
  ],
};

export default docs;
