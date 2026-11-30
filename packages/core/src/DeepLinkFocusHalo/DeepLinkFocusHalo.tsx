'use client';

import type { ReactNode } from 'react';
import { Crosshair, Link2, X } from 'lucide-react';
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

export interface DeepLinkFocusHaloProps extends BaseProps<HTMLDivElement> {
  /** Controlled active highlight state. */
  active?: boolean;
  /** Initial uncontrolled active state (defaults to `true`). */
  defaultActive?: boolean;
  /** Fired when active halo state changes (e.g. dismissed or re-triggered). */
  onActiveChange?: (active: boolean) => void;
  /** Label of the targeted frame or widget. */
  targetLabel?: string;
  /** Optional coordinate tag shown in the deep-link badge (e.g. `x: 1420, y: 680`). */
  coordinateLabel?: string;
  /** Target widget or frame wrapped by the focus halo. */
  children?: ReactNode;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('deep-link-focus-halo');

function DeepLinkFocusHaloInner({
  active,
  defaultActive = true,
  onActiveChange,
  targetLabel = 'Frame #3 — Checkout Flow',
  coordinateLabel = 'x: 1420, y: 680',
  children,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: DeepLinkFocusHaloProps) {
  const override = useComponentOverride('DeepLinkFocusHalo');
  const [isActive, setIsActive] = useControllableState<boolean>({
    value: active,
    defaultValue: defaultActive,
    onChange: onActiveChange,
  });

  const merged = mergeProps({
    themeTarget: themeProps('DeepLinkFocusHalo', {
      active: isActive,
    }),
    baseClassName: `${ROOT_CLASS} relative rounded-2xl p-3 w-full max-w-md min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label={`Deep link target: ${targetLabel}`} {...rest} {...merged}>
      {isActive ? (
        <span
          aria-hidden="true"
          data-testid="deep-link-halo-ring"
          className="pointer-events-none absolute -inset-1 rounded-[1.15rem] border-2 animate-pulse"
          style={{
            borderColor: 'var(--prism-primary-main)',
            boxShadow: '0 0 24px color-mix(in srgb, var(--prism-primary-main) 40%, transparent)',
          }}
        />
      ) : null}

      <div
        className={cx(
          'prism-slab relative rounded-xl p-3 flex flex-col gap-2.5 border',
          isActive ? 'shadow-md' : ''
        )}
        style={{
          borderColor: isActive ? 'var(--prism-primary-main)' : 'var(--prism-divider)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold min-w-0"
            style={STYLE_TEXT_PRIMARY}
          >
            <Link2 aria-hidden="true" className="w-3.5 h-3.5 shrink-0" style={STYLE_PRIMARY_MAIN} />
            <span className="truncate">{targetLabel}</span>
          </span>

          <div className="inline-flex items-center gap-1.5 shrink-0">
            <span
              className="prism-well px-2 py-0.5 rounded-full font-mono text-[10px] border"
              style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_SECONDARY }}
            >
              {coordinateLabel}
            </span>
            {isActive ? (
              <button
                type="button"
                aria-label="Dismiss focus halo"
                onClick={() => setIsActive(false)}
                className="prism-focus-ring prism-well h-6 w-6 rounded-full inline-flex items-center justify-center cursor-pointer border"
                style={STYLE_BORDER_DIVIDER}
              >
                <X aria-hidden="true" className="w-3 h-3" style={STYLE_TEXT_PRIMARY} />
              </button>
            ) : (
              <button
                type="button"
                aria-label="Ping deep link halo"
                onClick={() => setIsActive(true)}
                className="prism-focus-ring prism-well h-6 px-2 rounded-full inline-flex items-center gap-1 text-[10px] font-semibold cursor-pointer border"
                style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_PRIMARY_MAIN }}
              >
                <Crosshair aria-hidden="true" className="w-3 h-3" />
                Ping
              </button>
            )}
          </div>
        </div>

        <div className="prism-well rounded-lg p-2.5 text-xs" style={STYLE_TEXT_SECONDARY}>
          {children ?? 'Opened via direct coordinate deep-link. Camera focused on this spatial node.'}
        </div>
      </div>
    </div>
  );
}

export const DeepLinkFocusHalo = /*#__PURE__*/ memoWithDisplayName(
  DeepLinkFocusHaloInner,
  'DeepLinkFocusHalo'
);
