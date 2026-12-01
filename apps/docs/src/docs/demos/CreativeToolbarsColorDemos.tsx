import {
  ColorBalanceSplitToning,
  ColorHarmonySpectrumWheel,
  ContextualTaskBar,
  ForegroundBackgroundColorWell,
  HueSaturationRangePanel,
  LevelsBlackWhiteSlider,
  LutColorPresetBrowser,
  ObjectFormattingBar,
  QuickActionsMacroBar,
  SelectiveColorChannelMixer,
  ToolOptionsBar,
  VibranceExposureStrip,
  WorkspaceLayoutSwitcher,
} from '@refractor-ui/core';
import { pushToast, useAppDispatch } from '../../system/store';

export interface CreativeToolbarsColorDemosProps {
  componentId: string;
}

export function CreativeToolbarsColorDemos({ componentId }: CreativeToolbarsColorDemosProps) {
  const dispatch = useAppDispatch();

  switch (componentId) {
    case 'tool-options-bar':
      return (
        <div className="w-full max-w-4xl">
          <ToolOptionsBar
            onToolChange={(tool) =>
              dispatch(pushToast({ title: `Active tool: ${tool}`, tone: 'info' }))
            }
          />
        </div>
      );
    case 'contextual-task-bar':
      return (
        <div className="w-full max-w-3xl">
          <ContextualTaskBar
            onAction={(actionId) =>
              dispatch(pushToast({ title: `Contextual action: ${actionId}`, tone: 'emerald' }))
            }
          />
        </div>
      );
    case 'object-formatting-bar':
      return (
        <div className="w-full max-w-4xl">
          <ObjectFormattingBar />
        </div>
      );
    case 'workspace-layout-switcher':
      return (
        <div className="w-full max-w-3xl">
          <WorkspaceLayoutSwitcher
            onPresetChange={(preset) =>
              dispatch(pushToast({ title: `Workspace switched to ${preset}`, tone: 'info' }))
            }
          />
        </div>
      );
    case 'quick-actions-macro-bar':
      return (
        <div className="w-full max-w-3xl">
          <QuickActionsMacroBar
            onRunMacro={(id) =>
              dispatch(pushToast({ title: `Executed macro: ${id}`, tone: 'emerald' }))
            }
          />
        </div>
      );
    case 'hue-saturation-range-panel':
      return (
        <div className="w-full max-w-2xl">
          <HueSaturationRangePanel />
        </div>
      );
    case 'levels-black-white-slider':
      return (
        <div className="w-full max-w-2xl">
          <LevelsBlackWhiteSlider />
        </div>
      );
    case 'color-balance-split-toning':
      return (
        <div className="w-full max-w-2xl">
          <ColorBalanceSplitToning />
        </div>
      );
    case 'vibrance-exposure-strip':
      return (
        <div className="w-full max-w-2xl">
          <VibranceExposureStrip />
        </div>
      );
    case 'selective-color-channel-mixer':
      return (
        <div className="w-full max-w-2xl">
          <SelectiveColorChannelMixer />
        </div>
      );
    case 'foreground-background-color-well':
      return (
        <div className="w-full max-w-md">
          <ForegroundBackgroundColorWell />
        </div>
      );
    case 'color-harmony-spectrum-wheel':
      return (
        <div className="w-full max-w-2xl">
          <ColorHarmonySpectrumWheel />
        </div>
      );
    case 'lut-color-preset-browser':
      return (
        <div className="w-full max-w-3xl">
          <LutColorPresetBrowser />
        </div>
      );
    default:
      return null;
  }
}
