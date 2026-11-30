export const docs = {
  name: 'UrlRedirectMappingTable',
  displayName: 'URL Redirect Mapping Table',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['redirect', '301', '302', 'domains', 'ssl', 'seo', 'url-mapping', 'table'],
  usage: {
    description:
      'Rule editor table for 301/302 URL redirects paired with custom domain chips, SSL status badges, and primary domain forwarding controls.',
    bestPractices: [
      { guidance: true, description: 'Use 301 Permanent redirects for retired URLs to preserve search equity, and 302 Temporary for seasonal campaigns.' },
      { guidance: false, description: 'Create redirect loops where source and target paths point back to each other.' },
    ],
    accessibility: [
      {
        name: 'Semantic Overflow Table & IME-Safe Rule Entry',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Wraps `<table>` in `overflow-x-auto` with `<thead>` and `<tbody>`, guards Enter-key submission with `!e.nativeEvent.isComposing`, and labels every delete button with the source path.',
        description: 'Ensures accessible keyboard management of redirect rules on all screen sizes.',
      },
    ],
  },
  props: [
    { name: 'rules', type: 'ReadonlyArray<UrlRedirectRule>', defaultValue: '2 sample rules', description: 'Configured redirect rules.' },
    { name: 'domains', type: 'ReadonlyArray<CustomDomainEntry>', defaultValue: '3 sample domains', description: 'Custom domains and SSL statuses.' },
    { name: 'onAddRule', type: '(rule: UrlRedirectRule) => void', defaultValue: 'undefined', description: 'Fired when a new redirect rule is added.' },
    { name: 'onDeleteRule', type: '(ruleId: string) => void', defaultValue: 'undefined', description: 'Fired when a rule is deleted.' },
    { name: 'onSetPrimaryDomain', type: '(domain: string) => void', defaultValue: 'undefined', description: 'Fired when Set Primary is clicked.' },
  ],
};

export default docs;
