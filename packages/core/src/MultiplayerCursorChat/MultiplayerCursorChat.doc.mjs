export const docs = {
  name: 'MultiplayerCursorChat',
  displayName: 'Multiplayer Cursor Chat',
  group: 'Spatial Organization & Multiplayer Facilitation',
  category: 'spatial-multiplayer-facilitation',
  keywords: ['multiplayer', 'cursor', 'chat', 'presence', 'collaborators', 'quick-chat'],
  usage: {
    description:
      'Color-coded collaborator pointer canvas labeled with participant names plus an inline `/` quick-chat bubble input for ephemeral spatial commentary.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use `MultiplayerCursorChat` to let workshop participants drop quick one-line callouts beside their live cursor without opening a full chat drawer.',
      },
      {
        guidance: false,
        description:
          'Do not store long threaded discussions in cursor chat; use `SpatialCommentPinFilter` for persistent comment threads.',
      },
    ],
    accessibility: [
      {
        name: 'IME-Safe Quick Chat & Polite Broadcast Status',
        criterion: '2.1.1 Keyboard & 4.1.3 Status Messages',
        requirement:
          'Supports `/` to open quick chat, `Escape` to close, IME-safe `Enter` submission (`!event.nativeEvent.isComposing`), and announces sent bubbles via `aria-live="polite"`.',
        description:
          'Prevents CJK/IME composition commits from firing early while giving keyboard users effortless access to cursor chat.',
      },
    ],
  },
  props: [
    {
      name: 'cursors',
      type: 'ReadonlyArray<CollaboratorCursor>',
      defaultValue: '3 sample collaborator cursors',
      description: 'Color-coded collaborator pointers positioned on the canvas.',
    },
    {
      name: 'localUserName',
      type: 'string',
      defaultValue: "'You'",
      description: 'Label displayed on the local user quick-chat bubble.',
    },
    {
      name: 'onSendQuickChat',
      type: '(message: string) => void',
      defaultValue: 'undefined',
      description: 'Callback invoked when a quick-chat message is submitted.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables opening and submitting cursor chat.',
    },
  ],
  examples: [
    `<MultiplayerCursorChat onSendQuickChat={(msg) => { void msg; }} />`,
  ],
};

export default docs;
