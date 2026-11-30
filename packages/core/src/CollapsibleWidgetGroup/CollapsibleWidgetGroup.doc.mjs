export const docs = {
  name: 'CollapsibleWidgetGroup',
  displayName: 'Collapsible Widget Group',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['collapsible', 'widget', 'group', 'dashboard', 'section', 'drag', 'collapse'],
  usage: {
    description:
      'Titled dashboard container block bundling related charts and telemetry tiles with a collapse/expand toggle and drag-group handle.',
    bestPractices: [
      { guidance: true, description: 'Group related golden-signal charts into collapsible sections so large operational dashboards stay organized.' },
    ],
    accessibility: [
      {
        name: 'ARIA Expanded Group Header',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Header toggle button exposes aria-expanded to announce collapsed and expanded dashboard groups',
        description: 'Ensures keyboard and screen-reader users can fold and unfold dashboard sections cleanly.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Checkout Service Golden Signals'", description: 'Group heading.' },
    { name: 'subtitle', type: 'string', defaultValue: "'3 widgets'", description: 'Right-aligned summary badge.' },
    { name: 'defaultExpanded', type: 'boolean', defaultValue: 'true', description: 'Initial expanded state.' },
    { name: 'onToggle', type: '(expanded: boolean) => void', defaultValue: 'undefined', description: 'Callback fired when toggled.' },
    { name: 'children', type: 'ReactNode', defaultValue: '3 sample summary tiles', description: 'Widgets rendered inside the group.' },
  ],
  examples: [`<CollapsibleWidgetGroup title="Database Telemetry" subtitle="4 charts" />`],
};
