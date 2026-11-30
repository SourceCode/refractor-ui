export const docs = {
  name: 'SpatialPresentationPlayer',
  displayName: 'Spatial Presentation Player',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['presentation', 'frames', 'camera', 'playback', 'speaker-notes', 'slides', 'spatial'],
  usage: {
    description:
      'Frame 1..N spatial camera playback bar with Previous/Next stepping, IME-safe Arrow/Home/End keyboard navigation, progress scrubber segments, and a collapsible speaker notes drawer.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `SpatialPresentationPlayer` to guide audiences across ordered canvas frames with camera coordinates and private facilitator speaker notes.',
      },
      {
        guidance: false,
        description:
          'Do not trap focus inside the playback bar; allow users to tab cleanly between frame step controls and the notes drawer.',
      },
    ],
    accessibility: [
      {
        name: 'Keyboard Frame Stepping & Expanded Notes State',
        criterion: '2.1.1 Keyboard & 4.1.2 Name, Role, Value',
        requirement:
          'Supports IME-safe `ArrowLeft`/`ArrowRight`/`Home`/`End` navigation, exposes `aria-current="step"` on progress indicators, `aria-expanded` on the Notes toggle, and polite frame announcements.',
        description:
          'Provides full keyboard presentation control and clear frame context for assistive technologies.',
      },
    ],
  },
  props: [
    {
      name: 'frames',
      type: 'ReadonlyArray<PresentationFrame>',
      defaultValue: '4 sample frames',
      description: 'Ordered list of spatial presentation frames.',
    },
    {
      name: 'activeIndex',
      type: 'number',
      defaultValue: 'undefined',
      description: 'Controlled zero-based frame index.',
    },
    {
      name: 'onFrameChange',
      type: '(index: number, frame: PresentationFrame) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when the active frame changes.',
    },
    {
      name: 'defaultNotesOpen',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Whether the speaker notes drawer starts expanded.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables stepping and notes drawer toggle.',
    },
  ],
  examples: [
    `<SpatialPresentationPlayer onFrameChange={(i, f) => { void i; void f; }} />`,
  ],
};

export default docs;
