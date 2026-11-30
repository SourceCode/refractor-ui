import { useState } from 'react';
import {
  CategoryTreePropertyDialog,
  ConfigurationScopeBar,
  ConfigurationWizard,
  GroupBoxFrame,
  TabbedPropertySheet,
} from '@refractor-ui/core';

export interface PropertySheetsDialogsDemosProps {
  componentId: string;
}

export function PropertySheetsDialogsDemos({ componentId }: PropertySheetsDialogsDemosProps) {
  const [config, setConfig] = useState('Active(Debug)');
  const [platform, setPlatform] = useState('Active(x64)');
  const [dirty, setDirty] = useState(true);

  if (componentId === 'tabbed-property-sheet') {
    return (
      <TabbedPropertySheet
        title="Optical Renderer Properties"
        dirty={dirty}
        showHelp
        onApply={() => setDirty(false)}
        pages={[
          { id: 'general', label: 'General', content: <p className="text-xs">Target output path and shader cache settings.</p> },
          { id: 'optics', label: 'Optics', content: <p className="text-xs">IOR dispersion and specular rim calibration.</p> },
          { id: 'build', label: 'Build Events', content: <p className="text-xs">Pre-build and post-build script hooks.</p> },
        ]}
      />
    );
  }

  if (componentId === 'category-tree-property-dialog') {
    return (
      <CategoryTreePropertyDialog
        title="Refractor Solution Property Pages"
        dirty={dirty}
        onApply={() => setDirty(false)}
        scopeBar={
          <ConfigurationScopeBar
            configuration={config}
            onConfigurationChange={setConfig}
            platform={platform}
            onPlatformChange={setPlatform}
          />
        }
        categories={[
          {
            id: 'common',
            label: 'Common Properties',
            children: [
              { id: 'startup', label: 'Startup Project', content: <p className="text-xs">Single startup project: @refractor-ui/docs</p> },
            ],
          },
          {
            id: 'config',
            label: 'Configuration Properties',
            children: [
              { id: 'compiler', label: 'C/C++ Compiler', content: <p className="text-xs">Optimization: /O2 · Warnings: /W4 ({config} | {platform})</p> },
              { id: 'linker', label: 'Linker', content: <p className="text-xs">Incremental linking enabled for {platform}.</p> },
            ],
          },
        ]}
      />
    );
  }

  if (componentId === 'configuration-scope-bar') {
    return (
      <ConfigurationScopeBar
        configuration={config}
        onConfigurationChange={setConfig}
        platform={platform}
        onPlatformChange={setPlatform}
        onOpenManager={() => setConfig('Release')}
      />
    );
  }

  if (componentId === 'group-box-frame') {
    return (
      <GroupBoxFrame title="Shader Pipeline Options" description="Clustered optical rendering switches">
        <label className="flex items-center gap-2 text-xs">
          <input type="checkbox" defaultChecked /> Enable Single-Context WebGL Pool
        </label>
        <label className="flex items-center gap-2 text-xs">
          <input type="checkbox" defaultChecked /> Lock Sub-Pixel DPR Hairlines
        </label>
      </GroupBoxFrame>
    );
  }

  return (
    <ConfigurationWizard
      title="New Optical Component Wizard"
      steps={[
        { id: 'meta', title: 'Component Identity', subtitle: 'Name & category', content: <p className="text-xs">Configure component export name and canonical group.</p> },
        { id: 'tokens', title: 'Material & Motion', subtitle: 'Wafer / Lens / Prism', content: <p className="text-xs">Select optical material grade and semantic motion token.</p> },
        { id: 'finish', title: 'Review & Generate', subtitle: 'Open-Internals scaffold', content: <p className="text-xs">Ready to emit .tsx, .doc.mjs, .test.tsx, and index.ts.</p> },
      ]}
    />
  );
}
