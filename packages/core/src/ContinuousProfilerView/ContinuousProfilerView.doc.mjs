export const docs = {
  name: 'ContinuousProfilerView',
  displayName: 'Continuous Profiler View',
  group: 'Log Management, APM & Incident Ops',
  category: 'logs-apm-incidents',
  keywords: ['profiler', 'flame', 'cpu', 'heap', 'locks', 'hotspot', 'call-tree', 'apm'],
  usage: {
    description:
      'Call-tree flame bars and line-level hotspot rows highlighting CPU cycles, heap memory allocations, or lock contention across production services.',
    bestPractices: [
      { guidance: true, description: 'Preserve call-stack depth indentation so engineers can trace expensive leaf calls back to their entry handlers.' },
    ],
    accessibility: [
      {
        name: 'Dimension Switching & Exact Numeric Readouts',
        criterion: '1.4.1 Use of Color',
        requirement: 'Profiler dimension buttons expose aria-pressed and each call frame displays explicit numeric units (%, MB, ms)',
        description: 'Ensures hotspot severity is readable without relying solely on flame bar colors.',
      },
    ],
  },
  props: [
    { name: 'frames', type: 'ReadonlyArray<ProfilerHotspotFrame>', defaultValue: '4 sample call frames', description: 'Call-tree frames with CPU, heap, and lock metrics.' },
    { name: 'defaultDimension', type: "'cpu' | 'heap' | 'locks'", defaultValue: "'cpu'", description: 'Initial profiling dimension.' },
    { name: 'title', type: 'string', defaultValue: "'Continuous Profiler'", description: 'Header title.' },
  ],
  examples: [`<ContinuousProfilerView defaultDimension="heap" />`],
};
