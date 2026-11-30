export const docs = {
  name: 'EllipsisSubDialogCell',
  displayName: 'Ellipsis (…) Sub-Dialog Cell',
  group: 'Property Inspectors & Type Editors',
  category: 'property-inspectors-editors',
  keywords: ['ellipsis', 'sub-dialog', 'modal', 'property-cell', 'font', 'color', 'path'],
  usage: {
    description:
      'Property-grid value row with a trailing `…` button that launches a specialized modal editor for complex types such as fonts, colors, file paths, or nested collections.',
    bestPractices: [
      { guidance: true, description: 'Use `renderDialogContent` to mount specialized pickers (e.g. `CollectionItemEditor` or `ColorPicker`).' },
      { guidance: false, description: 'Avoid using `EllipsisSubDialogCell` for simple booleans or short strings that can be edited inline.' },
    ],
    accessibility: [
      {
        name: 'Accessible Modal Launch & IME-Safe Commit',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Labels the `…` trigger with `Edit <propertyName>`, uses `role="dialog" aria-modal="true"`, and guards Enter with `!e.nativeEvent.isComposing`.',
        description: 'Keeps nested modal property editors keyboard-friendly.',
      },
    ],
  },
  props: [
    { name: 'propertyName', type: 'string', defaultValue: 'required', description: 'Property label.' },
    { name: 'value', type: 'string', defaultValue: 'required', description: 'Formatted summary value.' },
    { name: 'editorKind', type: "'font' | 'color' | 'path' | 'collection'", defaultValue: "'path'", description: 'Complex editor category.' },
    { name: 'onCommit', type: '(nextValue: string) => void', defaultValue: 'undefined', description: 'Fired when OK commits the edited value.' },
  ],
};
