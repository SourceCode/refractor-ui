'use client';

import { useCallback, useId, useState } from 'react';
import { Eye, Radio, Users } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface BroadcastParticipant {
  id: string;
  name: string;
  initials: string;
  viewportLabel: string;
}

export interface FollowMeBroadcastControlProps extends BaseProps<HTMLDivElement> {
  /** Workshop participants available to follow or summon. */
  participants?: ReadonlyArray<BroadcastParticipant>;
  /** Controlled broadcasting state (`true` = all participants follow presenter). */
  broadcasting?: boolean;
  /** Initial uncontrolled broadcasting state (defaults to `false`). */
  defaultBroadcasting?: boolean;
  /** Callback invoked when broadcast state toggles. */
  onBroadcastingChange?: (broadcasting: boolean) => void;
  /** Controlled participant ID currently being followed. */
  followingParticipantId?: string | null;
  /** Initial uncontrolled followed participant ID (defaults to `null`). */
  defaultFollowingParticipantId?: string | null;
  /** Callback invoked when clicking a participant avatar to follow/unfollow. */
  onFollowParticipant?: (participant: BroadcastParticipant | null) => void;
  /** Disables broadcast and avatar follow controls. */
  disabled?: boolean;
}

const DEFAULT_PARTICIPANTS: ReadonlyArray<BroadcastParticipant> = [
  { id: 'p1', name: 'Elena Vance', initials: 'EV', viewportLabel: 'Frame 2 · Architecture' },
  { id: 'p2', name: 'Marcus Chen', initials: 'MC', viewportLabel: 'Frame 3 · Token Audit' },
  { id: 'p3', name: 'Priya Nair', initials: 'PN', viewportLabel: 'Frame 1 · Kickoff' },
  { id: 'p4', name: 'Liam Brooks', initials: 'LB', viewportLabel: 'Frame 4 · Roadmap' },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('follow-me-broadcast-control');

function FollowMeBroadcastControlInner({
  participants = DEFAULT_PARTICIPANTS,
  broadcasting,
  defaultBroadcasting = false,
  onBroadcastingChange,
  followingParticipantId,
  defaultFollowingParticipantId = null,
  onFollowParticipant,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: FollowMeBroadcastControlProps) {
  const override = useComponentOverride('FollowMeBroadcastControl');
  const headingId = useId();

  const [isBroadcasting, setIsBroadcasting] = useControllableState<boolean>({
    value: broadcasting,
    defaultValue: defaultBroadcasting,
    onChange: onBroadcastingChange,
  });

  const [followedId, setFollowedId] = useControllableState<string | null>({
    value: followingParticipantId,
    defaultValue: defaultFollowingParticipantId,
  });

  const [statusMessage, setStatusMessage] = useState<string>('');

  const followedParticipant = participants.find((p) => p.id === followedId) ?? null;

  const handleToggleBroadcast = useCallback(() => {
    if (disabled) {
      return;
    }
    const next = !isBroadcasting;
    setIsBroadcasting(next);
    if (next) {
      setFollowedId(null);
      setStatusMessage(`Broadcasting your viewport to ${participants.length} collaborators`);
    } else {
      setStatusMessage('Stopped Follow-Me viewport broadcast');
    }
  }, [disabled, isBroadcasting, participants.length, setFollowedId, setIsBroadcasting]);

  const handleAvatarClick = useCallback(
    (participant: BroadcastParticipant) => {
      if (disabled) {
        return;
      }
      if (followedId === participant.id) {
        setFollowedId(null);
        setStatusMessage(`Stopped following ${participant.name}`);
        onFollowParticipant?.(null);
      } else {
        setIsBroadcasting(false);
        setFollowedId(participant.id);
        setStatusMessage(`Following ${participant.name} (${participant.viewportLabel})`);
        onFollowParticipant?.(participant);
      }
    },
    [disabled, followedId, onFollowParticipant, setFollowedId, setIsBroadcasting]
  );

  const merged = mergeProps({
    themeTarget: themeProps('FollowMeBroadcastControl', {
      broadcasting: isBroadcasting,
      following: followedParticipant !== null,
      disabled,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab flex flex-col gap-3 p-4 w-full max-w-full min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div
      ref={ref}
      role="region"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : headingId}
      {...rest}
      {...merged}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            <Users className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Follow-Me Broadcast Control
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {isBroadcasting
                ? `Live: ${participants.length} collaborators synced to your viewport`
                : followedParticipant
                  ? `Following ${followedParticipant.name} · ${followedParticipant.viewportLabel}`
                  : 'Click Bring Everyone Here or select a participant avatar'}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={disabled}
          aria-pressed={isBroadcasting}
          data-testid="broadcast-toggle-btn"
          onClick={handleToggleBroadcast}
          className={cx(
            isBroadcasting ? 'prism-btn-primary' : 'prism-btn-secondary',
            'prism-focus-ring h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
          )}
        >
          <Radio aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
          <span>{isBroadcasting ? 'Stop Broadcast' : 'Bring Everyone Here'}</span>
        </button>
      </div>

      <div
        role="group"
        aria-label="Workshop participants"
        className="prism-well rounded-xl p-2.5 flex flex-wrap items-center gap-2 border"
        style={STYLE_BORDER_DIVIDER}
      >
        {participants.map((participant) => {
          const isFollowed = followedId === participant.id;
          return (
            <button
              key={participant.id}
              type="button"
              disabled={disabled}
              aria-pressed={isFollowed}
              data-testid={`follow-avatar-${participant.id}`}
              onClick={() => handleAvatarClick(participant)}
              className={cx(
                'prism-focus-ring prism-crystal h-9 pl-1.5 pr-3 rounded-full inline-flex items-center gap-2 text-xs font-medium border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
              )}
              style={{
                borderColor: isFollowed ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
                color: isFollowed ? 'var(--prism-primary-main)' : 'var(--prism-text-primary)',
              }}
            >
              <span
                className="w-6 h-6 rounded-full inline-flex items-center justify-center text-[11px] font-bold"
                style={{
                  backgroundColor: isFollowed
                    ? 'var(--prism-primary-main)'
                    : 'color-mix(in srgb, var(--prism-primary-main) 18%, transparent)',
                  color: isFollowed
                    ? 'var(--prism-primary-contrast)'
                    : 'var(--prism-primary-main)',
                }}
              >
                {participant.initials}
              </span>
              <span>{participant.name}</span>
              {isFollowed && <Eye aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />}
            </button>
          );
        })}
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {statusMessage || 'Viewport sync idle'}
      </div>
    </div>
  );
}

export const FollowMeBroadcastControl = /*#__PURE__*/ memoWithDisplayName(
  FollowMeBroadcastControlInner,
  'FollowMeBroadcastControl'
);
