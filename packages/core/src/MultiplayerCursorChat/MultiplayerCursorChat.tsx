'use client';

import { useCallback, useId, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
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

export type CursorAccentTone = 'primary' | 'info' | 'success' | 'warning';

export interface CollaboratorCursor {
  id: string;
  name: string;
  xPercent: number;
  yPercent: number;
  tone: CursorAccentTone;
  message?: string;
}

export interface MultiplayerCursorChatProps extends BaseProps<HTMLDivElement> {
  /** Collaborator cursors rendered on the live spatial canvas. */
  cursors?: ReadonlyArray<CollaboratorCursor>;
  /** Local user name attached to the `/` quick-chat cursor (defaults to `'You'`). */
  localUserName?: string;
  /** Callback fired when the user submits a quick-chat bubble message. */
  onSendQuickChat?: (message: string) => void;
  /** Disables opening or sending cursor chat. */
  disabled?: boolean;
}

const DEFAULT_CURSORS: ReadonlyArray<CollaboratorCursor> = [
  { id: 'c1', name: 'Maya', xPercent: 22, yPercent: 28, tone: 'info', message: 'Check contrast here!' },
  { id: 'c2', name: 'Devon', xPercent: 68, yPercent: 34, tone: 'success', message: 'Aligning hero grid' },
  { id: 'c3', name: 'Sora', xPercent: 46, yPercent: 72, tone: 'warning' },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('multiplayer-cursor-chat');

function getToneToken(tone: CursorAccentTone): string {
  switch (tone) {
    case 'primary':
      return 'var(--prism-primary-main)';
    case 'info':
      return 'var(--prism-info-main)';
    case 'success':
      return 'var(--prism-success-main)';
    case 'warning':
      return 'var(--prism-warning-main)';
  }
}

function MultiplayerCursorChatInner({
  cursors = DEFAULT_CURSORS,
  localUserName = 'You',
  onSendQuickChat,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: MultiplayerCursorChatProps) {
  const override = useComponentOverride('MultiplayerCursorChat');
  const headingId = useId();
  const inputId = useId();

  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [draft, setDraft] = useState<string>('');
  const [localBubble, setLocalBubble] = useState<string>('');

  const handleSubmit = useCallback(() => {
    if (disabled) {
      return;
    }
    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }
    setLocalBubble(trimmed);
    setDraft('');
    onSendQuickChat?.(trimmed);
  }, [disabled, draft, onSendQuickChat]);

  const handleStageKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (disabled || event.nativeEvent.isComposing) {
        return;
      }
      if (event.key === '/' && !chatOpen) {
        event.preventDefault();
        setChatOpen(true);
      } else if (event.key === 'Escape' && chatOpen) {
        event.preventDefault();
        setChatOpen(false);
      }
    },
    [chatOpen, disabled]
  );

  const handleInputKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLInputElement>) => {
      if (event.nativeEvent.isComposing) {
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        handleSubmit();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        setChatOpen(false);
      }
    },
    [handleSubmit]
  );

  const merged = mergeProps({
    themeTarget: themeProps('MultiplayerCursorChat', {
      chatOpen,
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
      onKeyDown={handleStageKeyDown}
      {...rest}
      {...merged}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            <MessageCircle className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Multiplayer Cursor Chat
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {cursors.length} live pointers · Press / for quick cursor chat
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={disabled}
          aria-pressed={chatOpen}
          onClick={() => setChatOpen((prev) => !prev)}
          className="prism-btn-secondary prism-focus-ring h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <MessageCircle aria-hidden="true" className="w-3.5 h-3.5" />
          <span>{chatOpen ? 'Close / Chat' : 'Open / Chat'}</span>
        </button>
      </div>

      <div
        data-testid="cursor-chat-stage"
        className="prism-well relative rounded-xl border w-full h-[192px] overflow-hidden"
        style={STYLE_BORDER_DIVIDER}
      >
        {cursors.map((cursor) => {
          const accent = getToneToken(cursor.tone);
          return (
            <div
              key={cursor.id}
              data-testid={`collab-cursor-${cursor.id}`}
              className="absolute flex flex-col items-start gap-1 pointer-events-none"
              style={{
                left: `${cursor.xPercent}%`,
                top: `${cursor.yPercent}%`,
              }}
            >
              <div className="flex items-center gap-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="w-3.5 h-3.5 shrink-0 prism-contain-box"
                >
                  <path d="M2 1 L13 7 L8 9 L6 14 Z" fill={accent} />
                </svg>
                <span
                  className="prism-crystal px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                  style={{
                    borderColor: accent,
                    color: accent,
                  }}
                >
                  {cursor.name}
                </span>
              </div>
              {cursor.message && (
                <div
                  className="prism-crystal ml-4 px-2.5 py-1 rounded-xl text-[11px] border max-w-[180px] truncate"
                  style={{
                    borderColor: accent,
                    color: 'var(--prism-text-primary)',
                  }}
                >
                  {cursor.message}
                </div>
              )}
            </div>
          );
        })}

        {localBubble && (
          <div
            data-testid="local-cursor-bubble"
            className="absolute bottom-3 left-3 prism-crystal px-2.5 py-1 rounded-full text-xs border"
            style={{
              borderColor: 'var(--prism-primary-main)',
              color: 'var(--prism-text-primary)',
            }}
          >
            <span className="font-semibold" style={STYLE_PRIMARY_MAIN}>
              {localUserName}:
            </span>{' '}
            {localBubble}
          </div>
        )}
      </div>

      {chatOpen && (
        <div className="flex items-center gap-2">
          <label htmlFor={inputId} className="sr-only">
            Cursor quick chat message
          </label>
          <input
            id={inputId}
            type="text"
            disabled={disabled}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Say something beside your cursor…"
            className={cx(
              'prism-well prism-focus-ring flex-1 min-w-0 h-9 px-3 rounded-full text-xs border disabled:opacity-50 disabled:cursor-not-allowed'
            )}
            style={{
              ...STYLE_BORDER_DIVIDER,
              color: 'var(--prism-text-primary)',
            }}
          />
          <button
            type="button"
            disabled={disabled || draft.trim().length === 0}
            onClick={handleSubmit}
            aria-label="Send cursor chat"
            className="prism-btn-primary prism-focus-ring h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </div>
      )}

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {localBubble ? `${localUserName} said: ${localBubble}` : `${cursors.length} collaborators active`}
      </div>
    </div>
  );
}

export const MultiplayerCursorChat = /*#__PURE__*/ memoWithDisplayName(
  MultiplayerCursorChatInner,
  'MultiplayerCursorChat'
);
