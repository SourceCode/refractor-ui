export const docs = {
  name: 'ToolOptionsBar',
  displayName: 'Tool Options Bar',
  group: 'Dynamic Tool & Contextual Configuration',
  category: 'tool-configuration',
  keywords: ['tool', 'options', 'brush', 'eraser', 'lasso', 'wand', 'text', 'move', 'toolbar'],
  usage: {
    description:
      'Persistent top configuration strip docked beneath the main menu that dynamically swaps tool parameters (size, opacity, smoothing, tolerance, feathering, or alignment) for the active creative tool.',
    bestPractices: [
      { guidance: true, description: 'Keep active tool options single-row and immediately scannable without opening modal dialogs.' },
    ],
    accessibility: [
      {
        name: 'Toolbar Role & Pressed States',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Tool selector buttons expose aria-pressed and every dynamic slider or checkbox has an explicit aria-label',
        description: 'Assistive technology announces the active tool and its dynamically swapped controls.',
      },
    ],
  },
  props: [
    { name: 'activeTool', type: "'brush' | 'eraser' | 'lasso' | 'wand' | 'text' | 'move'", defaultValue: 'undefined', description: 'Controlled active tool.' },
    { name: 'defaultTool', type: "'brush' | 'eraser' | 'lasso' | 'wand' | 'text' | 'move'", defaultValue: "'brush'", description: 'Initial tool when uncontrolled.' },
    { name: 'options', type: 'Partial<ToolOptionsState>', defaultValue: 'undefined', description: 'Optional overrides for current tool parameters.' },
    { name: 'onToolChange', type: '(tool: ToolOptionsBarTool) => void', defaultValue: 'undefined', description: 'Fired when a different tool is selected.' },
    { name: 'onOptionsChange', type: '(tool: ToolOptionsBarTool, next: ToolOptionsState) => void', defaultValue: 'undefined', description: 'Fired when any tool parameter changes.' },
  ],
  examples: [`<ToolOptionsBar defaultTool="brush" />`],
};
