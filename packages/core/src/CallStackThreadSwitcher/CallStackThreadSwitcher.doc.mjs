export const docs = {
  name: 'CallStackThreadSwitcher',
  displayName: 'Call Stack & Thread Switcher',
  group: 'IDE Build, Environment & Debugging Panels',
  category: 'ide-build-debugging',
  keywords: ['call-stack', 'threads', 'debugger', 'frames', 'stacktrace', 'breakpoint'],
  usage: {
    description:
      'Navigable list of active execution frames and runtime threads allowing developers to switch threads and jump directly to any caller’s source line and local scope.',
    bestPractices: [
      { guidance: true, description: 'Pair with `WatchLocalsInspector` so selecting a stack frame refreshes local variables for that scope.' },
      { guidance: false, description: 'Always include thread state (`running`/`paused`/`blocked`) in the thread switcher label.' },
    ],
    accessibility: [
      {
        name: 'Current Frame Location & Labeled Thread Selector',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Marks the active stack frame with `aria-current="location"` and labels the thread `<select>`.',
        description: 'Ensures rapid keyboard traversal through stack frames.',
      },
    ],
  },
  props: [
    { name: 'threads', type: 'ReadonlyArray<DebugThreadEntry>', defaultValue: 'required', description: 'Available runtime threads and their frames.' },
    { name: 'activeThreadId', type: 'string', defaultValue: 'required', description: 'Active thread identifier.' },
    { name: 'onThreadChange', type: '(threadId: string) => void', defaultValue: 'required', description: 'Fired when switching threads.' },
    { name: 'onSelectFrame', type: '(frame: CallStackFrameItem) => void', defaultValue: 'undefined', description: 'Fired when jumping to a stack frame.' },
  ],
};
