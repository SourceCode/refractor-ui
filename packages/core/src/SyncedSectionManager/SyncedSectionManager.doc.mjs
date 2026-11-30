export const docs = {
  name: 'SyncedSectionManager',
  displayName: 'Synced Section Manager',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['synced', 'reusable', 'global-section', 'symbols', 'instances', 'unlink'],
  usage: {
    description:
      'Reusable global section library showing instance usage counts across pages and toggling between globally synced edits and unlinked local copies.',
    bestPractices: [
      { guidance: true, description: 'Always surface instance counts before editing a synced section so authors know how many pages will update.' },
      { guidance: false, description: 'Detach a synced section without letting users re-link or see its current sync state.' },
    ],
    accessibility: [
      {
        name: 'Per-Section Sync Switch',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Each synced/local toggle exposes `role="switch"`, `aria-checked`, and an explicit section-scoped `aria-label`.',
        description: 'Clearly communicates global sync status for every reusable section.',
      },
    ],
  },
  props: [
    { name: 'sections', type: 'ReadonlyArray<SyncedSectionItem>', defaultValue: '3 default sections', description: 'Reusable sections in the library.' },
    { name: 'onToggleSync', type: '(sectionId: string, nextSynced: boolean) => void', defaultValue: 'undefined', description: 'Fired when sync status toggles.' },
    { name: 'onInsertInstance', type: '(section: SyncedSectionItem) => void', defaultValue: 'undefined', description: 'Fired when Insert is clicked.' },
  ],
};

export default docs;
