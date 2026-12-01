export const docs = {
  name: 'ActionsMacroRecorderPanel',
  displayName: 'Actions Macro Recorder Panel',
  group: 'Frame Animation, History & Automation',
  category: 'frame-animation-automation',
  keywords: ['actions', 'macro', 'recorder', 'batch', 'automation', 'steps', 'modal-pause', 'export'],
  usage: {
    description:
      'Record/stop/play macro list capturing sequences of edits, adjustments, and exports into reusable batch scripts, with per-step enable checkboxes, modal-pause toggle icons, an add-step bar, and step execution status.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use modal-pause toggles on interactive adjustment steps so batch runs pause for user confirmation before continuing.',
      },
    ],
    accessibility: [
      {
        name: 'IME-Safe Step Entry and Explicit Step Controls',
        criterion: '2.1.1 Keyboard',
        requirement:
          'Step checkboxes, modal-pause toggles, remove buttons, and IME-safe Enter submission are all keyboard accessible with explicit aria-labels.',
        description:
          'Users can author, toggle, reorder, and execute batch automation sequences entirely from the keyboard.',
      },
    ],
  },
  props: [
    {
      name: 'macroName',
      type: 'string',
      defaultValue: "'Batch Web Export'",
      description: 'Title displayed for the macro sequence.',
    },
    {
      name: 'steps',
      type: 'ReadonlyArray<MacroStepItem>',
      defaultValue: '3 sample steps',
      description: 'Controlled array of macro step items.',
    },
    {
      name: 'defaultSteps',
      type: 'ReadonlyArray<MacroStepItem>',
      defaultValue: '3 sample steps',
      description: 'Initial macro steps for uncontrolled mode.',
    },
    {
      name: 'onStepsChange',
      type: '(steps: ReadonlyArray<MacroStepItem>) => void',
      defaultValue: 'undefined',
      description: 'Callback fired whenever steps are added, removed, toggled, or updated.',
    },
    {
      name: 'onRunMacro',
      type: '(enabledSteps: ReadonlyArray<MacroStepItem>) => void',
      defaultValue: 'undefined',
      description: 'Callback fired when Play is triggered with all enabled steps.',
    },
    {
      name: 'onRecordToggle',
      type: '(recording: boolean) => void',
      defaultValue: 'undefined',
      description: 'Callback fired when recording starts or stops.',
    },
  ],
  examples: [`<ActionsMacroRecorderPanel />`],
};
