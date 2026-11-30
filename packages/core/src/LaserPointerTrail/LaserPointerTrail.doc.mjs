export const docs = {
  name: 'LaserPointerTrail',
  displayName: 'Laser Pointer Trail',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['laser', 'pointer', 'trail', 'presenter', 'svg', 'fade', 'facilitation'],
  usage: {
    description:
      'Presenter laser pointer stage drawing a temporary glowing SVG trail (`viewBox` + `prism-contain-box`) that fades out cleanly after pointer release or pulse demonstration.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `LaserPointerTrail` during live design reviews and walkthroughs to draw ephemeral attention without cluttering the persistent canvas.',
      },
      {
        guidance: false,
        description:
          'Do not use `LaserPointerTrail` for permanent freehand annotations; strokes intentionally fade out after `fadeDurationMs`.',
      },
    ],
    accessibility: [
      {
        name: 'Non-Pointer Pulse Trigger & Polite Trail Status',
        criterion: '2.1.1 Keyboard & 4.1.3 Status Messages',
        requirement:
          'Provides keyboard-accessible color selectors, a `Pulse` demo button, a `Clear` action, and an `aria-live="polite"` status line.',
        description:
          'Ensures presenter laser controls remain operable and observable via keyboard and assistive technologies.',
      },
    ],
  },
  props: [
    {
      name: 'beamColor',
      type: "'crimson' | 'primary' | 'amber' | 'emerald'",
      defaultValue: 'undefined',
      description: 'Controlled laser beam semantic token.',
    },
    {
      name: 'defaultBeamColor',
      type: "'crimson' | 'primary' | 'amber' | 'emerald'",
      defaultValue: "'crimson'",
      description: 'Initial uncontrolled laser beam color.',
    },
    {
      name: 'fadeDurationMs',
      type: 'number',
      defaultValue: '1400',
      description: 'Milliseconds before a completed stroke clears cleanly.',
    },
    {
      name: 'onStrokeComplete',
      type: '(points: ReadonlyArray<LaserTrailPoint>) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when a stroke completes.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables pointer drawing and controls.',
    },
  ],
  examples: [
    `<LaserPointerTrail onStrokeComplete={(pts) => { void pts; }} />`,
  ],
};

export default docs;
