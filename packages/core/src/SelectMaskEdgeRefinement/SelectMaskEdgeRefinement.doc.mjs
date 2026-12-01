export const docs = {
  name: 'SelectMaskEdgeRefinement',
  displayName: 'Select & Mask Edge Refinement',
  group: 'Selection, Vector & Masking',
  category: 'selection-vector-masking',
  keywords: ['mask', 'edge', 'refinement', 'onion-skin', 'marching-ants', 'rubylith', 'feather', 'contrast'],
  usage: {
    description:
      'Masking studio panel featuring view-mode overlay selector (onion-skin, marching-ants, rubylith-red, bw-matte) alongside Edge Detection, Smooth, Feather, Contrast, and Shift Edge sliders plus Invert and Reset actions.',
    bestPractices: [
      { guidance: true, description: 'Use B&W Matte view mode when tuning Contrast and Shift Edge for crisp alpha boundaries.' },
    ],
    accessibility: [
      {
        name: 'Labeled Range Sliders & Toggle States',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Every refinement slider has an explicit label and live numeric readout, and overlay/invert buttons expose aria-pressed',
        description: 'Screen-reader users can inspect and adjust edge refinement parameters precisely.',
      },
    ],
  },
  props: [
    { name: 'defaultValue', type: 'Partial<SelectMaskEdgeState>', defaultValue: 'DEFAULT_STATE', description: 'Initial mask overlay and edge slider values.' },
    { name: 'onChange', type: '(state: SelectMaskEdgeState) => void', defaultValue: 'undefined', description: 'Callback fired when any refinement control changes.' },
    { name: 'onInvert', type: '(inverted: boolean) => void', defaultValue: 'undefined', description: 'Callback fired when Invert Mask is toggled.' },
    { name: 'onReset', type: '() => void', defaultValue: 'undefined', description: 'Callback fired when Reset is clicked.' },
  ],
  examples: [`<SelectMaskEdgeRefinement />`],
};
