'use client';

import { useCallback, useId } from 'react';
import { Eye, EyeOff, Sparkles } from 'lucide-react';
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

export interface BrainstormSticky {
  id: string;
  author: string;
  text: string;
  isOwn?: boolean;
}

export interface BlindBrainstormToggleProps extends BaseProps<HTMLDivElement> {
  /** Brainstorm sticky notes subjected to private blind-mode obscuring. */
  stickies?: ReadonlyArray<BrainstormSticky>;
  /** Controlled private mode (`true` = peers' stickies obscured until revealed). */
  blindMode?: boolean;
  /** Initial uncontrolled private mode (defaults to `true`). */
  defaultBlindMode?: boolean;
  /** Callback invoked when blind mode toggles or Reveal All is clicked. */
  onBlindModeChange?: (blind: boolean) => void;
  /** Callback invoked explicitly when the facilitator clicks `Reveal All`. */
  onRevealAll?: () => void;
  /** Disables blind mode toggle and reveal action. */
  disabled?: boolean;
}

const DEFAULT_STICKIES: ReadonlyArray<BrainstormSticky> = [
  { id: 's1', author: 'You', text: 'Add optical refraction presets for cards', isOwn: true },
  { id: 's2', author: 'Maya', text: 'Ship keyboard-first frame presentation mode' },
  { id: 's3', author: 'Devon', text: 'Auto-group retro notes by sentiment score' },
  { id: 's4', author: 'Sora', text: 'Export board summary directly to markdown' },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('blind-brainstorm-toggle');

function BlindBrainstormToggleInner({
  stickies = DEFAULT_STICKIES,
  blindMode,
  defaultBlindMode = true,
  onBlindModeChange,
  onRevealAll,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: BlindBrainstormToggleProps) {
  const override = useComponentOverride('BlindBrainstormToggle');
  const headingId = useId();

  const [isBlind, setIsBlind] = useControllableState<boolean>({
    value: blindMode,
    defaultValue: defaultBlindMode,
    onChange: onBlindModeChange,
  });

  const handleToggleBlind = useCallback(() => {
    if (disabled) {
      return;
    }
    setIsBlind(!isBlind);
  }, [disabled, isBlind, setIsBlind]);

  const handleRevealAll = useCallback(() => {
    if (disabled || !isBlind) {
      return;
    }
    setIsBlind(false);
    onRevealAll?.();
  }, [disabled, isBlind, onRevealAll, setIsBlind]);

  const hiddenCount = isBlind ? stickies.filter((s) => !s.isOwn).length : 0;

  const merged = mergeProps({
    themeTarget: themeProps('BlindBrainstormToggle', {
      blind: isBlind,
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="prism-crystal w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
            style={STYLE_PRIMARY_MAIN}
          >
            {isBlind ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              Blind Brainstorm Mode
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {isBlind
                ? `Private mode active · ${hiddenCount} peer stickies obscured`
                : 'All brainstorm ideas revealed'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            role="switch"
            aria-checked={isBlind}
            disabled={disabled}
            data-testid="blind-mode-switch"
            onClick={handleToggleBlind}
            className={cx(
              'prism-focus-ring h-8 px-3 rounded-full text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
              isBlind ? 'prism-crystal' : 'border-transparent'
            )}
            style={{
              color: isBlind ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
              borderColor: isBlind ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
            }}
          >
            {isBlind ? 'Private On' : 'Private Off'}
          </button>

          <button
            type="button"
            disabled={disabled || !isBlind}
            data-testid="reveal-all-btn"
            onClick={handleRevealAll}
            className="prism-btn-primary prism-focus-ring h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Reveal All</span>
          </button>
        </div>
      </div>

      <div
        className="prism-well rounded-xl p-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border"
        style={STYLE_BORDER_DIVIDER}
      >
        {stickies.map((sticky) => {
          const obscured = isBlind && !sticky.isOwn;
          return (
            <div
              key={sticky.id}
              data-testid={`brainstorm-sticky-${sticky.id}`}
              data-obscured={obscured ? 'true' : 'false'}
              className="prism-crystal rounded-xl p-3 border flex flex-col gap-1"
              style={STYLE_BORDER_DIVIDER}
            >
              <span className="text-[11px] font-semibold" style={STYLE_TEXT_SECONDARY}>
                {obscured ? 'Hidden participant' : sticky.author}
              </span>
              <p
                className={cx('text-xs', obscured ? 'select-none opacity-60 italic' : undefined)}
                style={STYLE_TEXT_PRIMARY}
              >
                {obscured ? 'Idea obscured until facilitator clicks Reveal All' : sticky.text}
              </p>
            </div>
          );
        })}
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {isBlind
          ? `Blind brainstorm active: ${hiddenCount} stickies hidden to prevent groupthink.`
          : `Revealed all ${stickies.length} brainstorm stickies.`}
      </div>
    </div>
  );
}

export const BlindBrainstormToggle = /*#__PURE__*/ memoWithDisplayName(
  BlindBrainstormToggleInner,
  'BlindBrainstormToggle'
);
