export const docs = {
  name: 'CustomCodeInjectionDrawer',
  displayName: 'Custom Code Injection Drawer',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['code-injection', 'head', 'footer', 'css', 'scripts', 'embeds', 'custom-css'],
  usage: {
    description:
      'Scoped code editor panel with tabs for `<head>` scripts, footer embeds, and live CSS overrides with character counter and save trigger.',
    bestPractices: [
      { guidance: true, description: 'Sanitize and CSP-validate injected scripts server-side before publishing to production domains.' },
      { guidance: false, description: 'Render user-authored `<head>` or footer HTML via `dangerouslySetInnerHTML` inside the editor preview.' },
    ],
    accessibility: [
      {
        name: 'Scoped Tablist & Labeled Code Editor',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Scope tabs expose `role="tablist"` / `role="tab"` and the textarea dynamically updates its `aria-label` to match the active scope.',
        description: 'Keeps keyboard and screen-reader users oriented across head, footer, and CSS buffers.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'CustomCodeSnippets', defaultValue: 'undefined', description: 'Controlled code buffers for head, footer, and css.' },
    { name: 'onChange', type: '(next: CustomCodeSnippets) => void', defaultValue: 'undefined', description: 'Fired when any code buffer edits.' },
    { name: 'onSave', type: '(snippets: CustomCodeSnippets) => void', defaultValue: 'undefined', description: 'Fired when Save Code is clicked.' },
  ],
};

export default docs;
