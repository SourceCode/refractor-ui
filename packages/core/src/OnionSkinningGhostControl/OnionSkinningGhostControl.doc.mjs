export const docs = {
  name: 'OnionSkinningGhostControl',
  displayName: 'Onion Skinning Ghost Control',
  group: 'Frame Animation, History & Automation',
  category: 'frame-animation-automation',
  keywords: ['onion', 'skinning', 'ghost', 'frames', 'opacity', 'falloff', 'animation', 'overlay'],
  usage: {
    description:
      'Toggle and collapsible panel overlaying translucent previous (amber/red-tinted) and next (blue/cyan-tinted) ghost frames over an active frame preview, with sliders for previous/next range (0-5) and falloff opacity (10-90%).',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use distinct semantic color tokens for previous and next ghosts so animators can read motion direction immediately.',
      },
    ],
    accessibility: [
      {
        name: 'Accessible Range Controls and Preview Summary',
        criterion: '4.1.2 Name, Role, Value',
        requirement:
          'Toggle button uses aria-pressed, collapsible panel uses aria-expanded, and every slider has an explicit aria-label and numeric readout.',
        description:
          'Users can adjust onion skinning ranges and opacity accurately using keyboard arrows or assistive tools.',
      },
    ],
  },
  props: [
    {
      name: 'value',
      type: 'OnionSkinningConfig',
      defaultValue: '{ enabled: true, prevRange: 2, nextRange: 2, falloffOpacity: 55 }',
      description: 'Controlled onion skinning configuration.',
    },
    {
      name: 'activeFrameIndex',
      type: 'number',
      defaultValue: '4',
      description: 'Current active frame index displayed in the preview.',
    },
    {
      name: 'totalFrames',
      type: 'number',
      defaultValue: '12',
      description: 'Total frames in the active timeline.',
    },
    {
      name: 'defaultOpen',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Whether the slider settings panel starts expanded.',
    },
    {
      name: 'onChange',
      type: '(config: OnionSkinningConfig) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked whenever onion skinning settings change.',
    },
  ],
  examples: [`<OnionSkinningGhostControl />`],
};
