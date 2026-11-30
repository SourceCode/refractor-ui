export const docs = {
  name: 'FacetTagSidebar',
  displayName: 'Facet Tag Sidebar',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['facet', 'sidebar', 'filter', 'tags', 'checkbox', 'counts', 'logs'],
  usage: {
    description:
      'Collapsible sidebar listing indexed telemetry facets (status code, service, host, env) with live hit counts and include/exclude checkboxes.',
    bestPractices: [
      { guidance: true, description: 'Pair alongside LogExplorerLiveTail so operators can slice millions of log lines interactively.' },
    ],
    accessibility: [
      {
        name: 'Collapsible Facet Sections',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Section headers expose aria-expanded and checkboxes are associated with visible labels',
        description: 'Ensures full keyboard accessibility when navigating multi-facet filter rails.',
      },
    ],
  },
  props: [
    { name: 'groups', type: 'ReadonlyArray<FacetGroup>', defaultValue: 'Status Code, Service, Environment', description: 'Indexed facet groups with option counts.' },
    { name: 'onChange', type: '(selected: Record<string, ReadonlyArray<string>>) => void', defaultValue: 'undefined', description: 'Fired whenever facet checkbox selections change.' },
  ],
  examples: [`<FacetTagSidebar />`],
};
