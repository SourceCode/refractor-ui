export const docs = {
  name: 'ParameterSignatureBuilder',
  displayName: 'Type & Parameter Signature Builder',
  group: 'Property Inspectors & Type Editors',
  category: 'property-inspectors-editors',
  keywords: ['signature', 'parameters', 'arguments', 'props', 'modifiers', 'in', 'out', 'const'],
  usage: {
    description:
      'Structured row editor for defining function arguments, struct fields, or component props — mapping Name, Data Type, Default Value, and Modifiers (`in`, `out`, `const`, `optional`) with a live formatted signature preview.',
    bestPractices: [
      { guidance: true, description: 'Use `formatSignaturePreview()` to reuse the same deterministic signature formatting in code generators.' },
      { guidance: false, description: 'Avoid allowing unnamed parameters in codegen outputs; default empty names safely.' },
    ],
    accessibility: [
      {
        name: 'Pressed Modifier Toggles & Labeled Inputs',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Exposes `aria-pressed` on modifier pills and explicit `aria-label` on every row input.',
        description: 'Supports full keyboard-driven signature authoring.',
      },
    ],
  },
  props: [
    { name: 'symbolName', type: 'string', defaultValue: "'configureSurface'", description: 'Function or symbol name in the live signature preview.' },
    { name: 'parameters', type: 'ReadonlyArray<ParameterSignatureRow>', defaultValue: 'required', description: 'Structured parameter rows.' },
    { name: 'onChange', type: '(next: ParameterSignatureRow[]) => void', defaultValue: 'required', description: 'Fired on parameter add, edit, or delete.' },
  ],
};
