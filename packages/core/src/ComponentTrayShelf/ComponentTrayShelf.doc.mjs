export const docs = {
  name: 'ComponentTrayShelf',
  displayName: 'Component Tray (Non-Visual Shelf)',
  group: 'Visual Form Designers & Component Configuration',
  category: 'visual-form-designers',
  keywords: ['component-tray', 'non-visual', 'timer', 'adapter', 'watcher', 'designer', 'shelf'],
  usage: {
    description:
      'Dedicated horizontal strip docked beneath a visual form designer holding non-visual runtime components (such as Timers, Data Adapters, or File Watchers) so they can be selected and configured.',
    bestPractices: [
      { guidance: true, description: 'Sync `selectedId` with `ObjectPropertyGrid` so clicking a Timer or Watcher immediately opens its properties.' },
      { guidance: false, description: 'Do not place visual layout controls in the tray; reserve strictly for non-visual runtime services.' },
    ],
    accessibility: [
      {
        name: 'Pressed Selection Buttons',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Exposes `aria-pressed` on each docked component button inside a labeled region.',
        description: 'Allows keyboard inspection of non-visual designer objects.',
      },
    ],
  },
  props: [
    { name: 'components', type: 'ReadonlyArray<NonVisualComponentItem>', defaultValue: 'required', description: 'Non-visual runtime components in the tray.' },
    { name: 'selectedId', type: 'string', defaultValue: 'undefined', description: 'Selected component id.' },
    { name: 'onSelect', type: '(id: string) => void', defaultValue: 'undefined', description: 'Fired when a tray item is selected.' },
  ],
};
