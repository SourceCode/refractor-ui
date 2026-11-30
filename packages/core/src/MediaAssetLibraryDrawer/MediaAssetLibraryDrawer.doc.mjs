export const docs = {
  name: 'MediaAssetLibraryDrawer',
  displayName: 'Media Asset Library Drawer',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['media', 'assets', 'library', 'drawer', 'alt-text', 'folders', 'usage-count'],
  usage: {
    description:
      'Searchable, folder-organized visual asset manager with inline alt-text editor and per-asset usage count badges.',
    bestPractices: [
      { guidance: true, description: 'Encourage authors to populate alt text inline so every reused image remains accessible across all pages.' },
      { guidance: false, description: 'Delete assets with `usageCount > 0` without warning which pages reference them.' },
    ],
    accessibility: [
      {
        name: 'Asset-Scoped Alt Text Inputs & Folder Tabs',
        criterion: '1.1.1 Non-text Content',
        requirement: 'Each inline alt-text field has a unique filename-scoped `aria-label`, and folder filters expose `role="tablist"`.',
        description: 'Makes auditing and editing media accessibility metadata fast via keyboard.',
      },
    ],
  },
  props: [
    { name: 'assets', type: 'ReadonlyArray<MediaAssetItem>', defaultValue: '3 default assets', description: 'Media library items.' },
    { name: 'onSelectAsset', type: '(asset: MediaAssetItem) => void', defaultValue: 'undefined', description: 'Fired when Use Asset is clicked.' },
    { name: 'onUpdateAltText', type: '(assetId: string, altText: string) => void', defaultValue: 'undefined', description: 'Fired when inline alt text changes.' },
  ],
};

export default docs;
