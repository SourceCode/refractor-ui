'use client';

import type { ReactNode } from 'react';
import { FileText, PanelRightClose, PanelRightOpen } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface SpatialCardEmbedProps extends BaseProps<HTMLDivElement> {
  /** Card or mini-document title. */
  title?: string;
  /** Optional status pill (e.g. `In Review`, `PRD v2`). */
  statusLabel?: string;
  /** Optional assignee or owner name. */
  owner?: string;
  /** Scrollable body lines or document excerpt when `children` is omitted. */
  bodyLines?: ReadonlyArray<string>;
  /** Controlled side-peek expanded state. */
  sidePeekOpen?: boolean;
  /** Initial uncontrolled side-peek expanded state (defaults to `false`). */
  defaultSidePeekOpen?: boolean;
  /** Fired when side-peek expand toggle is clicked. */
  onSidePeekChange?: (open: boolean) => void;
  /** Optional custom scrollable body content. */
  children?: ReactNode;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('spatial-card-embed');

const DEFAULT_LINES: ReadonlyArray<string> = [
  'Objective: Unify infinite canvas camera physics across desktop and tablet viewports.',
  'Acceptance: 60fps zoom/pan at 1,200 sticky nodes with instant minimap sync.',
  'Open Question: Confirm default grid snapping threshold (8px vs 12px) with design ops.',
  'Dependencies: Optical glass slab tokens, multiplayer cursor channel, frame outline store.',
];

function SpatialCardEmbedInner({
  title = 'SPEC-204 · Spatial Camera Spec',
  statusLabel = 'In Review',
  owner = 'Alex Rivera',
  bodyLines = DEFAULT_LINES,
  sidePeekOpen,
  defaultSidePeekOpen = false,
  onSidePeekChange,
  children,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SpatialCardEmbedProps) {
  const override = useComponentOverride('SpatialCardEmbed');
  const [isPeekOpen, setIsPeekOpen] = useControllableState<boolean>({
    value: sidePeekOpen,
    defaultValue: defaultSidePeekOpen,
    onChange: onSidePeekChange,
  });

  const merged = mergeProps({
    themeTarget: themeProps('SpatialCardEmbed', {
      sidePeek: isPeekOpen,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 flex flex-col gap-2.5 w-full ${
      isPeekOpen ? 'max-w-xl' : 'max-w-sm'
    } min-w-0`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="article" aria-label={title} {...rest} {...merged}>
      <div className="flex items-start justify-between gap-2 min-w-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <FileText aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_PRIMARY_MAIN} />
          <h3 className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>

        <button
          type="button"
          aria-expanded={isPeekOpen}
          aria-label={isPeekOpen ? 'Close side peek' : 'Expand in side peek'}
          onClick={() => setIsPeekOpen(!isPeekOpen)}
          className="prism-focus-ring prism-well h-7 px-2 rounded-lg text-[11px] font-medium inline-flex items-center gap-1 border cursor-pointer shrink-0"
          style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_PRIMARY_MAIN }}
        >
          {isPeekOpen ? (
            <>
              <PanelRightClose aria-hidden="true" className="w-3.5 h-3.5" />
              <span>Collapse</span>
            </>
          ) : (
            <>
              <PanelRightOpen aria-hidden="true" className="w-3.5 h-3.5" />
              <span>Side Peek</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
        <span
          className="prism-well px-2 py-0.5 rounded-full border"
          style={{
            borderColor: 'color-mix(in srgb, var(--prism-primary-main) 45%, var(--prism-divider))',
            color: 'var(--prism-primary-main)',
          }}
        >
          {statusLabel}
        </span>
        <span style={STYLE_TEXT_SECONDARY}>Owner: {owner}</span>
      </div>

      <div
        data-testid="spatial-card-scroll-body"
        className="prism-well rounded-xl p-2.5 border max-h-36 overflow-y-auto flex flex-col gap-1.5 text-xs leading-relaxed"
        style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
      >
        {children ??
          bodyLines.map((line) => (
            <p key={line} className="m-0">
              {line}
            </p>
          ))}
      </div>

      {isPeekOpen ? (
        <div
          data-testid="spatial-card-peek-drawer"
          className="prism-crystal rounded-xl p-2.5 border text-[11px] flex items-center justify-between gap-2"
          style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_SECONDARY }}
        >
          <span>Side-peek inspector active — full document outline & linked comments synced.</span>
        </div>
      ) : null}
    </div>
  );
}

export const SpatialCardEmbed = /*#__PURE__*/ memoWithDisplayName(
  SpatialCardEmbedInner,
  'SpatialCardEmbed'
);
