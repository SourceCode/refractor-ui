export const docs = {
  name: 'PublishScheduleStatusBar',
  displayName: 'Publish & Schedule Status Bar',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['publish', 'draft', 'schedule', 'undo', 'redo', 'version', 'release-bar'],
  usage: {
    description:
      'Top-right release bar showing live vs draft vs scheduled status, undo/redo history, version restore, Save Draft, Schedule Publish, and Push Live actions.',
    bestPractices: [
      { guidance: true, description: 'Disable Undo/Redo when the edit stack is empty and announce status transitions via `aria-live="polite"`.' },
      { guidance: false, description: 'Push live changes without giving authors a Save Draft or version restore escape hatch.' },
    ],
    accessibility: [
      {
        name: 'Live Release Status & Disabled History Guards',
        criterion: '4.1.3 Status Messages',
        requirement: 'Status pill uses `role="status"` with `aria-live="polite"`, and icon buttons carry explicit `aria-label` attributes.',
        description: 'Keeps assistive technologies informed of publish and schedule transitions.',
      },
    ],
  },
  props: [
    { name: 'status', type: "'live' | 'draft' | 'scheduled'", defaultValue: "'draft'", description: 'Controlled release status.' },
    { name: 'versionLabel', type: 'string', defaultValue: "'v1.8 · Unsaved edits'", description: 'Version timestamp or label.' },
    { name: 'canUndo', type: 'boolean', defaultValue: 'true', description: 'Enables Undo button.' },
    { name: 'canRedo', type: 'boolean', defaultValue: 'false', description: 'Enables Redo button.' },
    { name: 'onUndo', type: '() => void', defaultValue: 'undefined', description: 'Fired on Undo.' },
    { name: 'onRedo', type: '() => void', defaultValue: 'undefined', description: 'Fired on Redo.' },
    { name: 'onRestoreVersion', type: '() => void', defaultValue: 'undefined', description: 'Fired on Restore version.' },
    { name: 'onSaveDraft', type: '() => void', defaultValue: 'undefined', description: 'Fired on Save Draft.' },
    { name: 'onSchedulePublish', type: '() => void', defaultValue: 'undefined', description: 'Fired on Schedule.' },
    { name: 'onPushLive', type: '() => void', defaultValue: 'undefined', description: 'Fired on Push Live.' },
  ],
};

export default docs;
