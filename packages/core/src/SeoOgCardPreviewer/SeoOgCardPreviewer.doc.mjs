export const docs = {
  name: 'SeoOgCardPreviewer',
  displayName: 'SEO & OG Card Previewer',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['seo', 'open-graph', 'og-card', 'meta', 'snippet', 'slug', 'social-preview'],
  usage: {
    description:
      'Live search engine snippet and Open Graph social card previewer with real-time character-count meters for meta title (60 chars), description (160 chars), and URL slug.',
    bestPractices: [
      { guidance: true, description: 'Keep meta titles under 60 characters and descriptions under 160 characters to prevent SERP truncation.' },
      { guidance: false, description: 'Leave URL slugs with unencoded spaces or trailing slashes inconsistent with canonical URLs.' },
    ],
    accessibility: [
      {
        name: 'Explicitly Labeled Metadata Inputs',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Meta title, description, and URL slug inputs carry explicit `aria-label` attributes alongside live character-count indicators.',
        description: 'Ensures assistive technology users can author and validate SEO metadata smoothly.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'SeoOgMetadata', defaultValue: 'undefined', description: 'Controlled SEO/OG metadata.' },
    { name: 'onChange', type: '(next: SeoOgMetadata) => void', defaultValue: 'undefined', description: 'Fired when title, description, or slug updates.' },
  ],
};

export default docs;
