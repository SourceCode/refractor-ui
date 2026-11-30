export const docs = {
  name: 'EventSignalBindingGrid',
  displayName: 'Event & Signal Binding Grid',
  group: 'Visual Form Designers & Component Configuration',
  category: 'visual-form-designers',
  keywords: ['events', 'signals', 'slots', 'onclick', 'onchange', 'handler', 'scaffold', 'inspector'],
  usage: {
    description:
      'Dedicated inspector grid listing a component’s lifecycle and interaction events (`OnClick`, `OnChange`, `OnResize`) paired with dropdowns to bind existing handlers or scaffold new ones.',
    bestPractices: [
      { guidance: true, description: 'Provide `onScaffoldHandler` to auto-generate typed handler stubs like `handleButtonClick`.' },
      { guidance: false, description: 'Avoid showing unbound handlers as broken; always include an explicit `(None)` option.' },
    ],
    accessibility: [
      {
        name: 'Scroll-Safe Semantic Table & Labeled Selects',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Wraps `<table>` in `overflow-x-auto` with `<thead>`/`<tbody>` and labels every handler `<select>`.',
        description: 'Ensures keyboard and mobile readability.',
      },
    ],
  },
  props: [
    { name: 'bindings', type: 'ReadonlyArray<EventSignalBindingRow>', defaultValue: 'required', description: 'Event rows and currently bound handler names.' },
    { name: 'availableHandlers', type: 'ReadonlyArray<string>', defaultValue: 'required', description: 'Selectable handler functions.' },
    { name: 'onBindChange', type: '(eventName: string, handler: string) => void', defaultValue: 'required', description: 'Fired when a handler binding changes.' },
    { name: 'onScaffoldHandler', type: '(eventName: string) => void', defaultValue: 'undefined', description: 'Optional handler scaffolding callback.' },
  ],
};
