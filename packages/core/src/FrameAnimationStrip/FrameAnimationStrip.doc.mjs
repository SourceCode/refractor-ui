export const docs = {
  name: 'FrameAnimationStrip',
  displayName: 'Frame Animation Strip',
  group: 'Frame Animation, History & Automation',
  category: 'frame-animation-automation',
  keywords: ['frame', 'animation', 'filmstrip', 'timeline', 'delay', 'playback', 'gif', 'sprite'],
  usage: {
    description:
      'Horizontal filmstrip displaying numbered thumbnail cards for each animation frame, per-frame delay dropdowns (0 / 0.05s / 0.1s / 0.2s / 0.5s), duplicate/delete/add frame actions, and play/pause/step playback controls.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Prevent deleting the final remaining frame so the animation strip always retains a valid active keyframe.',
      },
    ],
    accessibility: [
      {
        name: 'Labeled Frame Cards and Delay Selectors',
        criterion: '1.3.1 Info and Relationships',
        requirement:
          'Each frame card exposes aria-pressed state and each per-frame delay select has an explicit frame-indexed aria-label.',
        description:
          'Keyboard and assistive technology users can step through frames, inspect active state, and adjust timing without relying on visual highlights.',
      },
    ],
  },
  props: [
    {
      name: 'frames',
      type: 'ReadonlyArray<AnimationFrameItem>',
      defaultValue: '4 sample frames',
      description: 'Controlled array of animation frame items.',
    },
    {
      name: 'activeFrameId',
      type: 'string',
      defaultValue: 'first frame id',
      description: 'Currently selected frame identifier.',
    },
    {
      name: 'playing',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Controlled playback state.',
    },
    {
      name: 'onSelectFrame',
      type: '(frameId: string) => void',
      defaultValue: 'undefined',
      description: 'Callback fired when the active frame changes.',
    },
    {
      name: 'onFramesChange',
      type: '(frames: ReadonlyArray<AnimationFrameItem>) => void',
      defaultValue: 'undefined',
      description: 'Callback fired when frames are added, duplicated, deleted, or modified.',
    },
    {
      name: 'onPlayToggle',
      type: '(playing: boolean) => void',
      defaultValue: 'undefined',
      description: 'Callback fired when play/pause is toggled.',
    },
  ],
  examples: [`<FrameAnimationStrip />`],
};
