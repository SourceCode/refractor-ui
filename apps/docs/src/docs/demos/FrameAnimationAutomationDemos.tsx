import {
  ActionsMacroRecorderPanel,
  FrameAnimationStrip,
  FrameTweeningGenerator,
  HistoryStatesSnapshotScrubber,
  LoopFrameDisposalBar,
  OnionSkinningGhostControl,
  SpriteSheetPreviewer,
} from '@refractor-ui/core';
import { pushToast, useAppDispatch } from '../../system/store';

export interface FrameAnimationAutomationDemosProps {
  componentId: string;
}

export function FrameAnimationAutomationDemos({ componentId }: FrameAnimationAutomationDemosProps) {
  const dispatch = useAppDispatch();

  switch (componentId) {
    case 'frame-animation-strip':
      return (
        <div className="w-full max-w-4xl">
          <FrameAnimationStrip />
        </div>
      );
    case 'onion-skinning-ghost-control':
      return (
        <div className="w-full max-w-2xl">
          <OnionSkinningGhostControl />
        </div>
      );
    case 'frame-tweening-generator':
      return (
        <div className="w-full max-w-2xl">
          <FrameTweeningGenerator
            onGenerate={(config) =>
              dispatch(
                pushToast({
                  title: `Generated ${config.framesToAdd} tween frames`,
                  description: `${config.easing} interpolation`,
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );
    case 'loop-frame-disposal-bar':
      return (
        <div className="w-full max-w-3xl">
          <LoopFrameDisposalBar />
        </div>
      );
    case 'sprite-sheet-previewer':
      return (
        <div className="w-full max-w-2xl">
          <SpriteSheetPreviewer />
        </div>
      );
    case 'history-states-snapshot-scrubber':
      return (
        <div className="w-full max-w-2xl">
          <HistoryStatesSnapshotScrubber />
        </div>
      );
    case 'actions-macro-recorder-panel':
      return (
        <div className="w-full max-w-2xl">
          <ActionsMacroRecorderPanel />
        </div>
      );
    default:
      return null;
  }
}
