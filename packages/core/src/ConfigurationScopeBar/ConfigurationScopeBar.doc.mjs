export const docs = {
  name: 'ConfigurationScopeBar',
  displayName: 'Configuration & Platform Scope Bar',
  group: 'Property Sheets & Classic Configuration Dialogs',
  category: 'property-sheets-dialogs',
  keywords: ['configuration', 'platform', 'debug', 'release', 'win32', 'x64', 'scope-bar'],
  usage: {
    description:
      'Top header strip inside a settings dialog (`Configuration: Debug / Release`, `Platform: Win32 / x64`) that switches the active parameter context without closing the window.',
    bestPractices: [
      { guidance: true, description: 'Embed directly inside `CategoryTreePropertyDialog` via `scopeBar` to retarget compiler and linker settings live.' },
      { guidance: false, description: 'Do not discard unsaved edits silently when switching scope; prompt or persist per `(configuration, platform)` tuple.' },
    ],
    accessibility: [
      {
        name: 'Labeled Scope Selectors',
        criterion: '1.3.1 Info and Relationships',
        requirement: 'Associates explicit labels with both Configuration and Platform `<select>` elements.',
        description: 'Enables fast keyboard context switching.',
      },
    ],
  },
  props: [
    { name: 'configuration', type: 'string', defaultValue: 'required', description: 'Active build configuration.' },
    { name: 'onConfigurationChange', type: '(cfg: string) => void', defaultValue: 'required', description: 'Fired when configuration changes.' },
    { name: 'platform', type: 'string', defaultValue: 'required', description: 'Active target platform.' },
    { name: 'onPlatformChange', type: '(plat: string) => void', defaultValue: 'required', description: 'Fired when platform changes.' },
    { name: 'onOpenManager', type: '() => void', defaultValue: 'undefined', description: 'Optional handler for Configuration Manager button.' },
  ],
};
