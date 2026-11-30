export const docs = {
  name: 'BreakpointViewportSwitcher',
  displayName: 'Breakpoint Viewport Switcher',
  group: 'Visual Page Builder & Section Blocks',
  category: 'visual-page-builder',
  keywords: ['breakpoint', 'viewport', 'responsive', 'desktop', 'tablet', 'mobile', 'preview'],
  usage: {
    description:
      'Top-bar viewport toggle (`Desktop`, `Tablet`, `Mobile`, and custom pixel width) paired with a mobile-only layout override switch for responsive page editing.',
    bestPractices: [
      { guidance: true, description: 'Clamp custom pixel widths to sensible responsive bounds (320px–2560px) so the canvas never collapses.' },
      { guidance: false, description: 'Silently overwrite desktop layout rules when the user enables Mobile-only Layout override.' },
    ],
    accessibility: [
      {
        name: 'Pressed Breakpoint Group & Mobile Override Switch',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Preset buttons use `aria-pressed` and the mobile override toggle exposes `role="switch"` with `aria-checked`.',
        description: 'Clearly communicates active responsive preview mode to assistive technologies.',
      },
    ],
  },
  props: [
    { name: 'viewport', type: "'desktop' | 'tablet' | 'mobile' | 'custom'", defaultValue: "'desktop'", description: 'Controlled active viewport preset.' },
    { name: 'onViewportChange', type: '(viewport: ViewportBreakpoint, widthPx: number) => void', defaultValue: 'undefined', description: 'Fired when viewport changes.' },
    { name: 'widthPx', type: 'number', defaultValue: '1440', description: 'Controlled custom viewport width in pixels.' },
    { name: 'mobileOverride', type: 'boolean', defaultValue: 'false', description: 'Controlled mobile-only layout override toggle.' },
    { name: 'onMobileOverrideChange', type: '(enabled: boolean) => void', defaultValue: 'undefined', description: 'Fired when mobile-only override toggles.' },
  ],
};

export default docs;
