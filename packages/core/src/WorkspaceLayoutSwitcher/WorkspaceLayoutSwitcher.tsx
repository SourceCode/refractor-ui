'use client';

import { useState } from 'react';
import { ChevronDown, Keyboard, LayoutGrid, PanelRight, RotateCcw, Save } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type WorkspacePresetId = 'Essentials' | 'Painting' | 'Motion' | 'Diagramming' | 'Custom';

export interface WorkspacePresetConfig {
  id: WorkspacePresetId;
  dockedPanels: ReadonlyArray<string>;
  toolbars: ReadonlyArray<string>;
  shortcutProfile: string;
}

type WorkspaceLayoutSwitcherBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface WorkspaceLayoutSwitcherProps extends WorkspaceLayoutSwitcherBaseProps {
  /** Controlled active workspace preset. */
  activePreset?: WorkspacePresetId;
  /** Initial active workspace preset when uncontrolled. */
  defaultPreset?: WorkspacePresetId;
  /** Custom preset metadata definitions. */
  presets?: ReadonlyArray<WorkspacePresetConfig>;
  /** Fired when the user selects a workspace preset. */
  onPresetChange?: (preset: WorkspacePresetId) => void;
  /** Fired when the user clicks Save Custom. */
  onSaveCustom?: (config: WorkspacePresetConfig) => void;
  /** Fired when the user clicks Reset Layout. */
  onResetLayout?: (preset: WorkspacePresetId) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('workspace-layout-switcher');

export const DEFAULT_WORKSPACE_PRESETS: ReadonlyArray<WorkspacePresetConfig> = [
  {
    id: 'Essentials',
    dockedPanels: ['Layers', 'Properties', 'Color'],
    toolbars: ['Tools', 'Options'],
    shortcutProfile: 'Standard Studio',
  },
  {
    id: 'Painting',
    dockedPanels: ['Brushes', 'Color Wheel', 'Layers', 'Swatches'],
    toolbars: ['Brush Dock', 'Options'],
    shortcutProfile: 'Illustrator Stylus',
  },
  {
    id: 'Motion',
    dockedPanels: ['Timeline', 'Keyframes', 'Effects', 'Audio'],
    toolbars: ['Playback', 'Tools'],
    shortcutProfile: 'NLE Timeline',
  },
  {
    id: 'Diagramming',
    dockedPanels: ['Shapes', 'Connectors', 'Inspector', 'Outline'],
    toolbars: ['Object Ribbon', 'Quick Macros'],
    shortcutProfile: 'CAD & Vector',
  },
  {
    id: 'Custom',
    dockedPanels: ['Layers', 'Inspector', 'History'],
    toolbars: ['Tools', 'Contextual Bar'],
    shortcutProfile: 'User Custom',
  },
];

function WorkspaceLayoutSwitcherInner({
  activePreset: controlledPreset,
  defaultPreset = 'Essentials',
  presets = DEFAULT_WORKSPACE_PRESETS,
  onPresetChange,
  onSaveCustom,
  onResetLayout,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: WorkspaceLayoutSwitcherProps) {
  const override = useComponentOverride('WorkspaceLayoutSwitcher');
  const [internalPreset, setInternalPreset] = useState<WorkspacePresetId>(defaultPreset);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const currentPresetId = controlledPreset ?? internalPreset;
  const fallbackConfig: WorkspacePresetConfig = {
    id: 'Essentials',
    dockedPanels: ['Layers', 'Properties', 'History'],
    toolbars: ['Main', 'Options'],
    shortcutProfile: 'Standard',
  };
  const activeConfig: WorkspacePresetConfig =
    presets.find((p) => p.id === currentPresetId) ??
    presets[0] ??
    DEFAULT_WORKSPACE_PRESETS[0] ??
    fallbackConfig;

  const handleSelect = (nextId: WorkspacePresetId) => {
    if (controlledPreset === undefined) {
      setInternalPreset(nextId);
    }
    setStatusMessage(null);
    onPresetChange?.(nextId);
  };

  const handleSaveCustom = () => {
    if (controlledPreset === undefined) {
      setInternalPreset('Custom');
    }
    setStatusMessage('Saved as Custom');
    onSaveCustom?.({ ...activeConfig, id: 'Custom' });
  };

  const handleReset = () => {
    setStatusMessage(`Reset ${currentPresetId}`);
    onResetLayout?.(currentPresetId);
  };

  const merged = mergeProps({
    themeTarget: themeProps('WorkspaceLayoutSwitcher', { preset: currentPresetId }),
    baseClassName: cx(
      ROOT_CLASS,
      'prism-slab rounded-2xl p-3 flex flex-col gap-2.5 border'
    ),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div
      ref={ref}
      {...rest}
      {...merged}
      style={{ ...STYLE_BORDER_DIVIDER, ...merged.style }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5">
          <LayoutGrid
            className="w-4 h-4 block shrink-0 prism-contain-box"
            style={STYLE_PRIMARY_MAIN}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
            Workspace
          </span>
        </div>

        <label className="prism-chip h-8 rounded-xl px-2.5 inline-flex items-center gap-1.5 border" style={STYLE_BORDER_DIVIDER}>
          <span className="relative inline-flex items-center h-full">
            <select
              aria-label="Workspace layout preset"
              value={currentPresetId}
              onChange={(e) => handleSelect(e.target.value as WorkspacePresetId)}
              className="appearance-none bg-transparent text-xs font-semibold pr-5 focus-visible:outline-none cursor-pointer"
              style={STYLE_TEXT_PRIMARY}
            >
              {presets.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.id}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="w-3.5 h-3.5 pointer-events-none shrink-0 absolute right-0 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
              style={STYLE_TEXT_SECONDARY}
            />
          </span>
        </label>

        <div className="flex items-center gap-1.5 ml-auto">
          <button
            type="button"
            onClick={handleSaveCustom}
            className="prism-chip h-8 px-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_TEXT_PRIMARY}
          >
            <Save className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Save Custom</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="prism-chip h-8 px-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_TEXT_SECONDARY}
          >
            <RotateCcw className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Reset Layout</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
        <div className="flex items-center gap-1.5">
          <PanelRight className="w-3.5 h-3.5 block shrink-0 prism-contain-box" style={STYLE_TEXT_SECONDARY} aria-hidden="true" />
          <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
            Panels:
          </span>
          <span className="font-mono" style={STYLE_TEXT_PRIMARY}>
            {activeConfig.dockedPanels.join(', ')}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
            Toolbars:
          </span>
          <span className="font-mono" style={STYLE_TEXT_PRIMARY}>
            {activeConfig.toolbars.join(', ')}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Keyboard className="w-3.5 h-3.5 block shrink-0 prism-contain-box" style={STYLE_TEXT_SECONDARY} aria-hidden="true" />
          <span className="font-medium" style={STYLE_TEXT_SECONDARY}>
            Shortcuts:
          </span>
          <span className="font-semibold" style={STYLE_PRIMARY_MAIN}>
            {activeConfig.shortcutProfile}
          </span>
        </div>

        {statusMessage !== null && (
          <span role="status" className="ml-auto font-medium" style={STYLE_SUCCESS_MAIN}>
            {statusMessage}
          </span>
        )}
      </div>
    </div>
  );
}

export const WorkspaceLayoutSwitcher = /*#__PURE__*/ memoWithDisplayName(
  WorkspaceLayoutSwitcherInner,
  'WorkspaceLayoutSwitcher'
);
