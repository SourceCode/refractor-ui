export const docs = {
  name: 'FrameTweeningGenerator',
  displayName: 'Frame Tweening Generator',
  group: 'Frame Animation, History & Automation',
  category: 'frame-animation-automation',
  keywords: ['tween', 'inbetween', 'interpolate', 'frames', 'easing', 'position', 'opacity', 'animation'],
  usage: {
    description:
      'Dialog/panel inserting 1-20 intermediate frames between two selected keyframes (fromFrame -> toFrame), with checkboxes for Position, Opacity, and Layer Effects interpolation, easing curve selector, and Generate action.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Disable generation when source and destination frames are identical or when no interpolation parameters are selected.',
      },
    ],
    accessibility: [
      {
        name: 'Grouped Parameter Checkboxes and Labeled Frame Selectors',
        criterion: '1.3.1 Info and Relationships',
        requirement:
          'Interpolation parameters are grouped inside a fieldset with a legend, and frame/easing controls expose explicit labels.',
        description:
          'Screen readers announce parameter grouping and frame endpoints clearly before triggering frame generation.',
      },
    ],
  },
  props: [
    {
      name: 'totalFrames',
      type: 'number',
      defaultValue: '8',
      description: 'Total frames currently in the animation timeline.',
    },
    {
      name: 'defaultFromFrame',
      type: 'number',
      defaultValue: '1',
      description: 'Default starting frame index (1-based).',
    },
    {
      name: 'defaultToFrame',
      type: 'number',
      defaultValue: '2',
      description: 'Default ending frame index (1-based).',
    },
    {
      name: 'defaultFramesToAdd',
      type: 'number',
      defaultValue: '5',
      description: 'Default count of intermediate frames to insert (1-20).',
    },
    {
      name: 'defaultEasing',
      type: 'TweenEasing',
      defaultValue: "'ease-in-out'",
      description: 'Initial easing curve.',
    },
    {
      name: 'onGenerate',
      type: '(request: TweenRequest) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when Generate is clicked with valid tween settings.',
    },
    {
      name: 'onCancel',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Optional callback for closing or cancelling the tween dialog.',
    },
  ],
  examples: [`<FrameTweeningGenerator totalFrames={10} />`],
};
