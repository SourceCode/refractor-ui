export const docs = {
  name: 'FrameOutlineDrawer',
  displayName: 'Frame Outline Drawer',
  group: 'Infinite Canvas & Spatial Primitives',
  category: 'infinite-canvas-primitives',
  keywords: ['frame', 'outline', 'drawer', 'sidebar', 'camera', 'reorder', 'slides', 'canvas'],
  usage: {
    description:
      'Collapsible optical glass sidebar listing named board frames in presentation order with one-click camera-jump navigation and Move Up / Move Down reordering.',
    bestPractices: [
      { guidance: true, description: 'Pair with `SpatialPresentationPlayer` so frame order in the drawer matches slide playback order.' },
      { guidance: false, description: 'Do not omit accessible move labels when reordering frames via keyboard.' },
    ],
    accessibility: [
      {
        name: 'Ordered List & Boundary Reorder Controls',
        criterion: '2.1.1 Keyboard & 1.3.1 Info and Relationships',
        requirement: 'Renders frames as an `<ol>` with `aria-current="location"` on the active frame and disabled Move Up / Move Down buttons at list ends.',
        description: 'Allows keyboard and screen-reader users to navigate and reorder slides reliably.',
      },
    ],
  },
  props: [
    { name: 'frames', type: 'ReadonlyArray<BoardFrameOutlineItem>', defaultValue: 'undefined', description: 'Controlled ordered frames array.' },
    { name: 'defaultFrames', type: 'ReadonlyArray<BoardFrameOutlineItem>', defaultValue: 'DEFAULT_FRAMES', description: 'Initial uncontrolled frames array.' },
    { name: 'activeFrameId', type: 'string', defaultValue: 'undefined', description: 'Controlled active frame ID.' },
    { name: 'defaultActiveFrameId', type: 'string', defaultValue: "'frame-1'", description: 'Initial uncontrolled active frame ID.' },
    { name: 'open', type: 'boolean', defaultValue: 'undefined', description: 'Controlled drawer open state.' },
    { name: 'defaultOpen', type: 'boolean', defaultValue: 'true', description: 'Initial uncontrolled open state.' },
    { name: 'onOpenChange', type: '(open: boolean) => void', defaultValue: 'undefined', description: 'Fired when drawer collapses or expands.' },
    { name: 'onJumpToFrame', type: '(frame: BoardFrameOutlineItem) => void', defaultValue: 'undefined', description: 'Fired when a frame is clicked.' },
    { name: 'onReorderFrames', type: '(nextFrames: ReadonlyArray<BoardFrameOutlineItem>) => void', defaultValue: 'undefined', description: 'Fired when frame order changes.' },
    { name: 'title', type: 'string', defaultValue: "'Frames Outline'", description: 'Header title for the drawer.' },
  ],
  examples: [`<FrameOutlineDrawer onJumpToFrame={(f) => console.warn(f.title)} />`],
};

export default docs;
