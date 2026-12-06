'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, Wrench } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import {
  STYLE_ERROR_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type A11yAuditCategory = 'missing-alt' | 'broken-link' | 'heading-order' | 'low-contrast';
export type A11yAuditSeverity = 'error' | 'warning';

export interface A11yAuditIssue {
  id: string;
  category: A11yAuditCategory;
  severity: A11yAuditSeverity;
  title: string;
  location: string;
  resolved?: boolean;
}

export interface A11yContrastAuditPanelProps extends BaseProps<HTMLDivElement> {
  /** Pre-publish accessibility & contrast findings. */
  issues?: ReadonlyArray<A11yAuditIssue>;
  /** Fired when user clicks Quick Fix / Jump on an issue. */
  onQuickFix?: (issue: A11yAuditIssue) => void;
  /** Fired when Re-scan Page is clicked. */
  onRescan?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('a11y-contrast-audit-panel');
const DEFAULT_ISSUES: ReadonlyArray<A11yAuditIssue> = /*#__PURE__*/ Object.freeze([
  { id: 'a1', category: 'missing-alt', severity: 'error', title: 'Missing alt text on hero showcase image', location: 'Hero Section · Image Block' },
  { id: 'a2', category: 'low-contrast', severity: 'error', title: 'Subtitle contrast 3.1:1 (requires 4.5:1 AA)', location: 'Pricing Section · Tier Caption' },
  { id: 'a3', category: 'heading-order', severity: 'warning', title: 'Skipped heading level (H1 → H4)', location: 'FAQ Section · Question List' },
  { id: 'a4', category: 'broken-link', severity: 'warning', title: 'Unresolved internal link (/old-docs)', location: 'Site Footer · Resources' },
]);

function A11yContrastAuditPanelInner({
  issues = DEFAULT_ISSUES,
  onQuickFix,
  onRescan,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: A11yContrastAuditPanelProps) {
  const override = useComponentOverride('A11yContrastAuditPanel');
  const [resolvedIds, setResolvedIds] = useState<ReadonlySet<string>>(() => new Set());

  const unresolvedCount = issues.filter(
    (issue) => !(resolvedIds.has(issue.id) || Boolean(issue.resolved))
  ).length;

  const handleFix = (issue: A11yAuditIssue) => {
    setResolvedIds((prev) => {
      const next = new Set(prev);
      next.add(issue.id);
      return next;
    });
    onQuickFix?.(issue);
  };

  const merged = mergeProps({
    themeTarget: themeProps('A11yContrastAuditPanel', { unresolvedCount }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Accessibility and Contrast Audit Panel" {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {unresolvedCount === 0 ? (
            <CheckCircle2 aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_SUCCESS_MAIN} />
          ) : (
            <ShieldAlert aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_WARNING_MAIN} />
          )}
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Pre-Publish A11y & Contrast Audit
          </span>
          <span
            role="status"
            aria-live="polite"
            className="prism-well px-2 py-0.5 rounded-full text-[10px] font-mono tabular-nums"
            style={unresolvedCount === 0 ? STYLE_SUCCESS_MAIN : STYLE_WARNING_MAIN}
          >
            {unresolvedCount === 0 ? 'All checks passed' : `${unresolvedCount} open`}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setResolvedIds(new Set());
            onRescan?.();
          }}
          className="prism-btn-secondary prism-focus-ring px-3 py-1 rounded-full text-xs font-medium cursor-pointer"
        >
          Re-scan Page
        </button>
      </div>

      <div className="flex flex-col gap-2">
        {issues.map((issue) => {
          const isResolved = resolvedIds.has(issue.id) || Boolean(issue.resolved);
          return (
            <div
              key={issue.id}
              className="prism-well rounded-xl p-3 flex flex-wrap items-center justify-between gap-2.5"
            >
              <div className="flex items-start gap-2 min-w-0 flex-1">
                {isResolved ? (
                  <CheckCircle2 aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0" style={STYLE_SUCCESS_MAIN} />
                ) : (
                  <AlertTriangle
                    aria-hidden="true"
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={issue.severity === 'error' ? STYLE_ERROR_MAIN : STYLE_WARNING_MAIN}
                  />
                )}
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
                    {issue.title}
                  </span>
                  <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
                    {issue.location} · {issue.category}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={isResolved}
                onClick={() => handleFix(issue)}
                className="prism-btn-primary prism-focus-ring px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Wrench aria-hidden="true" className="w-3 h-3" />
                <span>{isResolved ? 'Fixed' : 'Quick Fix'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const A11yContrastAuditPanel = /*#__PURE__*/ memoWithDisplayName(
  A11yContrastAuditPanelInner,
  'A11yContrastAuditPanel'
);
