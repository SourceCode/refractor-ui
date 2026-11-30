'use client';

import { useCallback, useId, useState } from 'react';
import { Lock, LockOpen, ShieldCheck } from 'lucide-react';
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

export type ObjectLockTier = 'unlocked' | 'standard' | 'facilitator';

export interface TwoTierObjectLockProps extends BaseProps<HTMLDivElement> {
  /** Label of the targeted canvas object (defaults to `'Workshop Architecture Frame'`). */
  objectLabel?: string;
  /** Controlled lock tier (`'unlocked' | 'standard' | 'facilitator'`). */
  lockTier?: ObjectLockTier;
  /** Initial uncontrolled lock tier (defaults to `'unlocked'`). */
  defaultLockTier?: ObjectLockTier;
  /** Callback when the lock tier changes. */
  onLockTierChange?: (tier: ObjectLockTier) => void;
  /** Whether the current user has facilitator/owner privileges (defaults to `true`). */
  isFacilitator?: boolean;
  /** Disables all lock controls. */
  disabled?: boolean;
}

interface TierMeta {
  id: ObjectLockTier;
  label: string;
  description: string;
}

const TIERS: ReadonlyArray<TierMeta> = [
  { id: 'unlocked', label: 'Unlocked', description: 'Free to move, resize, or edit.' },
  { id: 'standard', label: 'Standard Lock', description: 'Prevents accidental drag; any editor can unlock.' },
  {
    id: 'facilitator',
    label: 'Facilitator Lock',
    description: 'Owner-only protected lock for workshop templates.',
  },
];

const ROOT_CLASS = /*#__PURE__*/ stableClassName('two-tier-object-lock');

function renderTierIcon(tier: ObjectLockTier) {
  switch (tier) {
    case 'unlocked':
      return <LockOpen aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
    case 'standard':
      return <Lock aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
    case 'facilitator':
      return <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />;
  }
}

function TwoTierObjectLockInner({
  objectLabel = 'Workshop Architecture Frame',
  lockTier,
  defaultLockTier = 'unlocked',
  onLockTierChange,
  isFacilitator = true,
  disabled = false,
  className,
  style,
  xstyle,
  'aria-label': ariaLabel,
  ref,
  ...rest
}: TwoTierObjectLockProps) {
  const override = useComponentOverride('TwoTierObjectLock');
  const headingId = useId();

  const [activeTier, setActiveTier] = useControllableState<ObjectLockTier>({
    value: lockTier,
    defaultValue: defaultLockTier,
    onChange: onLockTierChange,
  });

  const [statusMessage, setStatusMessage] = useState<string>('');

  const isLockedByFacilitatorForMember = activeTier === 'facilitator' && !isFacilitator;

  const handleSelectTier = useCallback(
    (nextTier: ObjectLockTier) => {
      if (disabled) {
        return;
      }
      if (!isFacilitator && (activeTier === 'facilitator' || nextTier === 'facilitator')) {
        setStatusMessage('Only a facilitator can modify a facilitator-protected lock.');
        return;
      }
      setActiveTier(nextTier);
      const meta = TIERS.find((t) => t.id === nextTier);
      setStatusMessage(`${objectLabel} set to ${meta ? meta.label : nextTier}`);
    },
    [activeTier, disabled, isFacilitator, objectLabel, setActiveTier]
  );

  const activeMeta: TierMeta = TIERS.find((t) => t.id === activeTier) ?? {
    id: 'unlocked',
    label: 'Unlocked',
    description: 'Free to move, resize, or edit.',
  };

  const merged = mergeProps({
    themeTarget: themeProps('TwoTierObjectLock', {
      tier: activeTier,
      facilitator: isFacilitator,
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
            {renderTierIcon(activeTier)}
          </span>
          <div className="min-w-0">
            <h3 id={headingId} className="text-sm font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
              {objectLabel}
            </h3>
            <p className="text-xs truncate" style={STYLE_TEXT_SECONDARY}>
              {activeMeta.description}
            </p>
          </div>
        </div>

        <span
          data-testid="lock-role-badge"
          className="prism-crystal px-2.5 py-0.5 rounded-full text-[11px] font-semibold border"
          style={STYLE_BORDER_DIVIDER}
        >
          {isFacilitator ? 'Facilitator Role' : 'Participant Role'}
        </span>
      </div>

      <div
        role="group"
        aria-label="Object lock tier"
        className="prism-well p-1.5 rounded-xl grid grid-cols-1 sm:grid-cols-3 gap-1.5"
      >
        {TIERS.map((tier) => {
          const isSelected = activeTier === tier.id;
          const isTierDisabled =
            disabled ||
            isLockedByFacilitatorForMember ||
            (!isFacilitator && tier.id === 'facilitator');
          return (
            <button
              key={tier.id}
              type="button"
              disabled={isTierDisabled}
              aria-pressed={isSelected}
              data-testid={`lock-tier-${tier.id}`}
              onClick={() => handleSelectTier(tier.id)}
              className={cx(
                'prism-focus-ring h-9 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
                isSelected ? 'prism-crystal' : 'border-transparent'
              )}
              style={{
                color: isSelected ? 'var(--prism-primary-main)' : 'var(--prism-text-secondary)',
                borderColor: isSelected ? 'var(--prism-primary-main)' : 'transparent',
              }}
            >
              {renderTierIcon(tier.id)}
              <span>{tier.label}</span>
            </button>
          );
        })}
      </div>

      <div role="status" aria-live="polite" className="text-xs" style={STYLE_TEXT_SECONDARY}>
        {statusMessage || `Current lock state: ${activeMeta.label}`}
      </div>
    </div>
  );
}

export const TwoTierObjectLock = /*#__PURE__*/ memoWithDisplayName(
  TwoTierObjectLockInner,
  'TwoTierObjectLock'
);
