import {
  AffinityClusterAction,
  AutoTidyGridHandles,
  BlindBrainstormToggle,
  DotVotingSessionBar,
  DynamicAlignmentGuides,
  FollowMeBroadcastControl,
  LaserPointerTrail,
  MultiplayerCursorChat,
  ObjectTypeTransformer,
  SharedWorkshopTimer,
  SpatialCommentPinFilter,
  SpatialPresentationPlayer,
  StampReactionEmoteWheel,
  TwoTierObjectLock,
} from '@refractor-ui/core';
import { pushToast, useAppDispatch } from '../../system/store';

export interface SpatialMultiplayerFacilitationDemosProps {
  componentId: string;
}

export function SpatialMultiplayerFacilitationDemos({
  componentId,
}: SpatialMultiplayerFacilitationDemosProps) {
  const dispatch = useAppDispatch();

  switch (componentId) {
    case 'auto-tidy-grid-handles':
      return (
        <div className="w-full max-w-3xl">
          <AutoTidyGridHandles
            onTidySnap={(res) =>
              dispatch(
                pushToast({
                  title: `Tidied ${res.itemCount} items into ${res.columns} columns`,
                  description: `Row gap ${res.rowGap}px · Col gap ${res.columnGap}px`,
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'dynamic-alignment-guides':
      return (
        <div className="w-full max-w-2xl">
          <DynamicAlignmentGuides
            onNudge={(obj) =>
              dispatch(
                pushToast({
                  title: `Nudged ${obj.label}`,
                  description: `Position (${obj.x}, ${obj.y})`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'affinity-cluster-action':
      return (
        <div className="w-full max-w-4xl">
          <AffinityClusterAction
            onCluster={(groups, dim) =>
              dispatch(
                pushToast({
                  title: `Clustered into ${groups.length} groups by ${dim}`,
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'two-tier-object-lock':
      return (
        <div className="w-full max-w-2xl">
          <TwoTierObjectLock
            onLockTierChange={(tier) =>
              dispatch(
                pushToast({
                  title: `Lock tier changed to ${tier}`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'object-type-transformer':
      return (
        <div className="w-full max-w-3xl">
          <ObjectTypeTransformer
            onTransform={(nextType) =>
              dispatch(
                pushToast({
                  title: `Converted object to ${nextType}`,
                  description: 'Text content preserved in place',
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'laser-pointer-trail':
      return (
        <div className="w-full max-w-2xl">
          <LaserPointerTrail
            onStrokeComplete={(pts) =>
              dispatch(
                pushToast({
                  title: `Presenter laser stroke (${pts.length} pts)`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'multiplayer-cursor-chat':
      return (
        <div className="w-full max-w-3xl">
          <MultiplayerCursorChat
            onSendQuickChat={(msg) =>
              dispatch(
                pushToast({
                  title: 'Cursor chat sent',
                  description: msg,
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'follow-me-broadcast-control':
      return (
        <div className="w-full max-w-3xl">
          <FollowMeBroadcastControl
            onBroadcastingChange={(on) =>
              dispatch(
                pushToast({
                  title: on ? 'Follow-Me broadcast started' : 'Follow-Me broadcast stopped',
                  tone: on ? 'emerald' : 'info',
                })
              )
            }
            onFollowParticipant={(p) =>
              dispatch(
                pushToast({
                  title: p ? `Following ${p.name}` : 'Stopped following participant',
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'shared-workshop-timer':
      return (
        <div className="w-full max-w-2xl">
          <SharedWorkshopTimer
            onComplete={() =>
              dispatch(
                pushToast({
                  title: 'Workshop timer complete!',
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'dot-voting-session-bar':
      return (
        <div className="w-full max-w-3xl">
          <DotVotingSessionBar
            onShowResults={(ranked) =>
              dispatch(
                pushToast({
                  title: ranked[0]
                    ? `Top voted: ${ranked[0].label} (${ranked[0].votes})`
                    : 'Voting results displayed',
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'blind-brainstorm-toggle':
      return (
        <div className="w-full max-w-3xl">
          <BlindBrainstormToggle
            onRevealAll={() =>
              dispatch(
                pushToast({
                  title: 'Revealed all brainstorm stickies',
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'spatial-presentation-player':
      return (
        <div className="w-full max-w-3xl">
          <SpatialPresentationPlayer
            onFrameChange={(idx, frame) =>
              dispatch(
                pushToast({
                  title: `Frame ${idx + 1}: ${frame.title}`,
                  description: frame.cameraLabel,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'spatial-comment-pin-filter':
      return (
        <div className="w-full max-w-3xl">
          <SpatialCommentPinFilter
            onSelectPin={(pin) =>
              dispatch(
                pushToast({
                  title: `Selected comment by ${pin.author}`,
                  description: pin.body,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'stamp-reaction-emote-wheel':
      return (
        <div className="w-full max-w-3xl">
          <StampReactionEmoteWheel
            onDropStamp={(stamp) =>
              dispatch(
                pushToast({
                  title: `Dropped ${stamp.label} stamp`,
                  tone: 'emerald',
                })
              )
            }
            onTriggerBurst={(_kind, label) =>
              dispatch(
                pushToast({
                  title: `Triggered ${label} reaction burst`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    default:
      return null;
  }
}
