export const docs = {
  name: 'ConfigurationWizard',
  displayName: 'Configuration Wizard',
  group: 'Property Sheets & Classic Configuration Dialogs',
  category: 'property-sheets-dialogs',
  keywords: ['wizard', 'guided', 'back', 'next', 'finish', 'scaffolding', 'setup', 'dialog'],
  usage: {
    description:
      'Sequential, guided property sheet (`< Back`, `Next >`, `Finish`, `Cancel`) for project scaffolding, database setup, or component generation with per-step validation guards.',
    bestPractices: [
      { guidance: true, description: 'Set `canProceed: false` on a step until required fields pass validation.' },
      { guidance: false, description: 'Keep wizards to 3–6 focused steps with a clear final summary before `Finish`.' },
    ],
    accessibility: [
      {
        name: 'Ordered Step List & Current Step Indicator',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Marks the active step with `aria-current="step"` inside an ordered list and disables invalid forward navigation.',
        description: 'Clearly communicates wizard progress to assistive technologies.',
      },
    ],
  },
  props: [
    { name: 'title', type: 'string', defaultValue: "'Configuration Wizard'", description: 'Wizard dialog heading.' },
    { name: 'steps', type: 'ReadonlyArray<ConfigurationWizardStep>', defaultValue: 'required', description: 'Ordered wizard step definitions.' },
    { name: 'activeStepIndex', type: 'number', defaultValue: '0', description: 'Controlled active step index.' },
    { name: 'onFinish', type: '() => void', defaultValue: 'undefined', description: 'Fired when Finish is clicked on the final step.' },
    { name: 'onCancel', type: '() => void', defaultValue: 'undefined', description: 'Fired when Cancel is clicked.' },
  ],
};
