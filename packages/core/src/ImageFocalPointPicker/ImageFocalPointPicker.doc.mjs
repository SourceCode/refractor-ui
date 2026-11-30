export const docs = {
  name: 'ImageFocalPointPicker',
  displayName: 'Image Focal Point Picker',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['focal-point', 'image', 'crop', 'object-position', 'aspect-ratio', 'crosshair'],
  usage: {
    description:
      'Interactive crosshair dot overlaid on a preview frame defining `(x%, y%)` focal point coordinates across 16:9, 4:3, 1:1, and 9:16 aspect-ratio crops.',
    bestPractices: [
      { guidance: true, description: 'Bind the resulting `(x%, y%)` coordinates directly to CSS `object-position` for responsive hero banners.' },
      { guidance: false, description: 'Omit keyboard navigation on the focal crosshair handle.' },
    ],
    accessibility: [
      {
        name: '2D Keyboard Crosshair Slider',
        criterion: '2.1.1 Keyboard',
        requirement: 'Crosshair handle supports Arrow keys (±2%, Shift ±10%) and announces exact horizontal and vertical percentages via `aria-valuetext`.',
        description: 'Allows precise focal-point adjustment without pointer input.',
      },
    ],
  },
  props: [
    { name: 'value', type: '{ x: number; y: number }', defaultValue: 'undefined', description: 'Controlled focal point percentages.' },
    { name: 'defaultValue', type: '{ x: number; y: number }', defaultValue: '{ x: 50, y: 50 }', description: 'Initial focal point when uncontrolled.' },
    { name: 'onChange', type: '(next: FocalPoint) => void', defaultValue: 'undefined', description: 'Fired when focal point updates.' },
    { name: 'imageSrc', type: 'string', defaultValue: 'undefined', description: 'Optional preview image URL.' },
    { name: 'imageAlt', type: 'string', defaultValue: "'Focal point preview'", description: 'Accessible alt text for preview image.' },
  ],
};

export default docs;
