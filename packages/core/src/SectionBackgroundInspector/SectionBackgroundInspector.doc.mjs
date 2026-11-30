export const docs = {
  name: 'SectionBackgroundInspector',
  displayName: 'Section Background Inspector',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['background', 'backdrop', 'gradient', 'video', 'parallax', 'overlay', 'generative'],
  usage: {
    description:
      'Tabbed section backdrop control supporting solid, gradient, image, video, and generative modes with overlay opacity and scroll-parallax speed sliders.',
    bestPractices: [
      { guidance: true, description: 'Use overlay opacity above 30% when placing light text over busy image or video backdrops.' },
      { guidance: false, description: 'Enable high scroll-parallax speed when `prefers-reduced-motion: reduce` is active.' },
    ],
    accessibility: [
      {
        name: 'Backdrop Mode Tablist & Labeled Sliders',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Backdrop types expose `role="tablist"` / `role="tab"` with `aria-selected`, and opacity/parallax controls carry explicit `aria-label` attributes.',
        description: 'Ensures full keyboard control of section background properties.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'SectionBackgroundConfig', defaultValue: 'undefined', description: 'Controlled backdrop configuration.' },
    { name: 'defaultValue', type: 'SectionBackgroundConfig', defaultValue: 'gradient / 35% / 20%', description: 'Initial config when uncontrolled.' },
    { name: 'onChange', type: '(next: SectionBackgroundConfig) => void', defaultValue: 'undefined', description: 'Fired when backdrop settings change.' },
  ],
};

export default docs;
