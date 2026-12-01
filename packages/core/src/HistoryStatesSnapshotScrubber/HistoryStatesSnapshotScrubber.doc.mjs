export const docs = {
  name: 'HistoryStatesSnapshotScrubber',
  displayName: 'History States Snapshot Scrubber',
  group: 'Frame Animation, History & Automation',
  category: 'frame-animation-automation',
  keywords: ['history', 'undo', 'redo', 'snapshot', 'scrubber', 'history-brush', 'stack'],
  usage: {
    description:
      'Chronological undo/redo stack displaying named edit steps, a top-pinned Snapshots list with a Take Snapshot button, and a History Brush source marker toggle per state or snapshot.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Visually dim undone states below the current active step while keeping them clickable for instant redo scrubbing.',
      },
    ],
    accessibility: [
      {
        name: 'Current Step and Brush Source State',
        criterion: '4.1.2 Name, Role, Value',
        requirement:
          'The active edit step exposes aria-current="step" and every History Brush source toggle exposes aria-pressed with an explicit state or snapshot name.',
        description:
          'Assistive technologies clearly communicate both the active undo/redo position and the active History Brush source.',
      },
    ],
  },
  props: [
    {
      name: 'states',
      type: 'ReadonlyArray<HistoryStateEntry>',
      defaultValue: '5 sample edit states',
      description: 'Chronological list of edit states.',
    },
    {
      name: 'snapshots',
      type: 'ReadonlyArray<HistorySnapshotEntry>',
      defaultValue: '1 initial snapshot',
      description: 'Pinned snapshots displayed above the edit stack.',
    },
    {
      name: 'activeIndex',
      type: 'number',
      defaultValue: 'last state index',
      description: 'Controlled active state index in the undo/redo stack.',
    },
    {
      name: 'brushSourceId',
      type: 'string | null',
      defaultValue: "'snap-1'",
      description: 'Active History Brush source identifier (state or snapshot ID).',
    },
    {
      name: 'onSelectState',
      type: '(index: number, state: HistoryStateEntry) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when scrubbing, undoing, or redoing to a history state.',
    },
    {
      name: 'onTakeSnapshot',
      type: '(snapshot: HistorySnapshotEntry) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when a new snapshot is captured.',
    },
    {
      name: 'onBrushSourceChange',
      type: '(sourceId: string | null) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when the History Brush source marker is toggled.',
    },
  ],
  examples: [`<HistoryStatesSnapshotScrubber />`],
};
