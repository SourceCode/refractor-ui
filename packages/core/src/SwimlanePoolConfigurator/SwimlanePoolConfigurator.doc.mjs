export const docs = {
  name: 'SwimlanePoolConfigurator',
  displayName: 'Swimlane Pool Configurator',
  group: 'Diagramming, Shapes & Smart Containers',
  category: 'diagramming-shapes',
  keywords: ['swimlane', 'pool', 'bpmn', 'process', 'lanes', 'horizontal', 'vertical', 'magnetize'],
  usage: {
    description:
      'Properties panel for multi-lane process diagrams controlling lane count (add/remove), horizontal vs vertical orientation, header/lane tone swatches, lane reordering, and Magnetize snapping.',
    bestPractices: [
      { guidance: true, description: 'Keep Magnetize enabled when rearranging process steps so shapes automatically bind to their lane.' },
    ],
    accessibility: [
      {
        name: 'Accessible Lane Reordering',
        criterion: '2.1.1 Keyboard',
        requirement: 'Every lane provides keyboard-accessible Move Up, Move Down, Tone, and Remove controls with disabled boundaries',
        description: 'Users can reorder and customize swimlanes without drag-and-drop.',
      },
    ],
  },
  props: [
    { name: 'defaultValue', type: 'Partial<SwimlanePoolState>', defaultValue: '3 horizontal lanes', description: 'Initial swimlane pool orientation, tones, magnetize flag, and lanes.' },
    { name: 'onChange', type: '(state: SwimlanePoolState) => void', defaultValue: 'undefined', description: 'Callback fired whenever the pool configuration changes.' },
  ],
  examples: [`<SwimlanePoolConfigurator />`],
};
