export const docs = {
  name: 'A11yContrastAuditPanel',
  displayName: 'A11y & Contrast Audit Panel',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['accessibility', 'a11y', 'contrast', 'wcag', 'audit', 'alt-text', 'headings', 'broken-links'],
  usage: {
    description:
      'Pre-publish accessibility checklist scanning missing alt text, broken links, skipped heading levels, and low contrast ratios with quick-fix jump actions and re-scan support.',
    bestPractices: [
      { guidance: true, description: 'Surface blocking WCAG AA contrast and missing alt-text issues right before Push Live.' },
      { guidance: false, description: 'Hide warning-level heading-order or broken-link findings without giving authors a direct jump-to-fix action.' },
    ],
    accessibility: [
      {
        name: 'Live Open-Issue Counter & Disabled Fixed States',
        criterion: '4.1.3 Status Messages',
        requirement: 'Announces open finding count via `role="status"` / `aria-live="polite"` and disables resolved Quick Fix buttons with `disabled:cursor-not-allowed`.',
        description: 'Ensures assistive technology users can verify audit progress in real time.',
      },
    ],
  },
  props: [
    { name: 'issues', type: 'ReadonlyArray<A11yAuditIssue>', defaultValue: '4 sample findings', description: 'Pre-publish accessibility issues.' },
    { name: 'onQuickFix', type: '(issue: A11yAuditIssue) => void', defaultValue: 'undefined', description: 'Fired when Quick Fix is clicked on an issue.' },
    { name: 'onRescan', type: '() => void', defaultValue: 'undefined', description: 'Fired when Re-scan Page is clicked.' },
  ],
};

export default docs;
