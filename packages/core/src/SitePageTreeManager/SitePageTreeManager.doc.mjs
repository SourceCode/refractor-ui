export const docs = {
  name: 'SitePageTreeManager',
  displayName: 'Site Page Tree Manager',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['pages', 'sitemap', 'navigation', 'folder', 'homepage', 'draft', 'page-tree'],
  usage: {
    description:
      'Hierarchical sidebar organizing Main Navigation pages, dropdown folders, unlinked/draft pages, homepage assignment, and per-page settings triggers.',
    bestPractices: [
      { guidance: true, description: 'Clearly distinguish Main Navigation routes from Not Linked / Draft landing pages.' },
      { guidance: false, description: 'Allow assigning a dropdown folder container as the site homepage.' },
    ],
    accessibility: [
      {
        name: 'Descriptive Homepage & Settings Controls',
        criterion: '2.4.4 Link Purpose',
        requirement: 'Each homepage toggle and settings button includes the page title in its `aria-label`.',
        description: 'Avoids ambiguous repeated icon buttons inside hierarchical lists.',
      },
    ],
  },
  props: [
    { name: 'pages', type: 'ReadonlyArray<SitePageItem>', defaultValue: 'default sitemap', description: 'Site page hierarchy.' },
    { name: 'activePageId', type: 'string', defaultValue: 'undefined', description: 'Controlled active page ID.' },
    { name: 'homepageId', type: 'string', defaultValue: 'undefined', description: 'Controlled homepage ID.' },
    { name: 'onSelectPage', type: '(pageId: string) => void', defaultValue: 'undefined', description: 'Fired when a page is selected.' },
    { name: 'onSetHomepage', type: '(pageId: string) => void', defaultValue: 'undefined', description: 'Fired when a page is set as homepage.' },
    { name: 'onOpenPageSettings', type: '(page: SitePageItem) => void', defaultValue: 'undefined', description: 'Fired when page settings is clicked.' },
    { name: 'onAddPage', type: '(bucket: SitePageBucket) => void', defaultValue: 'undefined', description: 'Fired when adding a page to a bucket.' },
  ],
};

export default docs;
