export const docs = {
  name: 'BitmaskFlagsChecklist',
  displayName: 'Bitmask / Flags Enum Checklist',
  group: 'Property Inspectors & Type Editors',
  category: 'property-inspectors-editors',
  keywords: ['bitmask', 'flags', 'enum', 'bitwise', 'checklist', 'constants', 'win32'],
  usage: {
    description:
      'Inline matrix of checkboxes mapping individual boolean flags into a single combined integer bitmask (`0x00000000`) and pipe-delimited constant expression (e.g. `WS_VISIBLE | WS_BORDER`).',
    bestPractices: [
      { guidance: true, description: 'Use distinct powers of two (`1 << 0`, `1 << 1`, …) for each `BitmaskFlagDef.bit`.' },
      { guidance: false, description: 'Avoid mutating flags directly without passing the computed mask through `onChange`.' },
    ],
    accessibility: [
      {
        name: 'Grouped Native Checkboxes',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Renders native `<input type="checkbox">` wrapped in `<label>` inside `role="group"`.',
        description: 'Full keyboard toggle and screen-reader state support.',
      },
    ],
  },
  props: [
    { name: 'flags', type: 'ReadonlyArray<BitmaskFlagDef>', defaultValue: 'required', description: 'Bitmask flag constant definitions.' },
    { name: 'value', type: 'number', defaultValue: 'required', description: 'Combined integer bitmask.' },
    { name: 'onChange', type: '(mask: number, expr: string) => void', defaultValue: 'required', description: 'Fired with updated integer mask and pipe expression.' },
  ],
};
