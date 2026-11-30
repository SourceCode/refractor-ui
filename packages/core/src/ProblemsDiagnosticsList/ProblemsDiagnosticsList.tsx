'use client';

import { useMemo, useState } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type DiagnosticSeverity = 'error' | 'warning' | 'info';

export interface DiagnosticItem {
  readonly id: string;
  readonly severity: DiagnosticSeverity;
  readonly code: string;
  readonly message: string;
  readonly file: string;
  readonly line: number;
}

export interface ProblemsDiagnosticsListProps extends BaseProps<HTMLDivElement> {
  /** Diagnostic messages (errors, warnings, info). */
  diagnostics: ReadonlyArray<DiagnosticItem>;
  /** Fired when a diagnostic row or file location is clicked. */
  onSelectDiagnostic?: (item: DiagnosticItem) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('problems-diagnostics-list');
const SEVERITY_RANK: Readonly<Record<DiagnosticSeverity, number>> = /*#__PURE__*/ Object.freeze({
  error: 0,
  warning: 1,
  info: 2,
});

function ProblemsDiagnosticsListInner({
  diagnostics,
  onSelectDiagnostic,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ProblemsDiagnosticsListProps) {
  const override = useComponentOverride('ProblemsDiagnosticsList');
  const [severityFilter, setSeverityFilter] = useState<'all' | DiagnosticSeverity>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'severity' | 'file'>('severity');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = diagnostics.filter((d) => {
      if (severityFilter !== 'all' && d.severity !== severityFilter) return false;
      if (!q) return true;
      return (
        d.message.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.file.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) =>
      sortBy === 'severity'
        ? SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity]
        : a.file.localeCompare(b.file) || a.line - b.line
    );
  }, [diagnostics, query, severityFilter, sortBy]);

  const counts = useMemo(() => {
    let errors = 0;
    let warnings = 0;
    let infos = 0;
    for (const d of diagnostics) {
      if (d.severity === 'error') errors += 1;
      else if (d.severity === 'warning') warnings += 1;
      else infos += 1;
    }
    return { errors, warnings, infos };
  }, [diagnostics]);

  const merged = mergeProps({
    themeTarget: themeProps('ProblemsDiagnosticsList', { filter: severityFilter }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden flex flex-col`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Problems and Diagnostics" {...rest} {...merged}>
      <div
        className="px-3.5 py-2 border-b flex flex-wrap items-center justify-between gap-2"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <div className="inline-flex flex-wrap gap-1" role="group" aria-label="Filter diagnostics by severity">
          {(
            [
              { id: 'all', label: `All (${diagnostics.length})` },
              { id: 'error', label: `Errors (${counts.errors})` },
              { id: 'warning', label: `Warnings (${counts.warnings})` },
              { id: 'info', label: `Info (${counts.infos})` },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              aria-pressed={severityFilter === btn.id}
              onClick={() => setSeverityFilter(btn.id)}
              className={`prism-focus-prismatic rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer ${
                severityFilter === btn.id ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-2">
          <input
            type="search"
            aria-label="Filter diagnostics"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter code or file…"
            className="prism-well rounded-lg px-2 py-1 text-xs w-36"
            style={STYLE_TEXT_PRIMARY}
          />
          <button
            type="button"
            onClick={() => setSortBy((prev) => (prev === 'severity' ? 'file' : 'severity'))}
            className="prism-btn-secondary prism-focus-prismatic rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer"
          >
            Sort: {sortBy === 'severity' ? 'Severity' : 'File'}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto max-h-[240px] overflow-y-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="border-b prism-well" style={{ borderColor: 'var(--prism-border-divider)' }}>
              <th className="text-left px-3 py-1.5 font-semibold" style={STYLE_TEXT_SECONDARY}>Severity</th>
              <th className="text-left px-3 py-1.5 font-semibold" style={STYLE_TEXT_SECONDARY}>Code</th>
              <th className="text-left px-3 py-1.5 font-semibold" style={STYLE_TEXT_SECONDARY}>Message</th>
              <th className="text-left px-3 py-1.5 font-semibold" style={STYLE_TEXT_SECONDARY}>Location</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr
                key={item.id}
                className="border-b"
                style={{ borderColor: 'var(--prism-border-divider)' }}
              >
                <td className="px-3 py-1.5 uppercase font-mono text-[10px] font-semibold" style={STYLE_TEXT_PRIMARY}>
                  {item.severity}
                </td>
                <td className="px-3 py-1.5 font-mono" style={STYLE_TEXT_SECONDARY}>
                  {item.code}
                </td>
                <td className="px-3 py-1.5" style={STYLE_TEXT_PRIMARY}>
                  {item.message}
                </td>
                <td className="px-3 py-1.5 font-mono whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onSelectDiagnostic?.(item)}
                    className="prism-focus-prismatic underline cursor-pointer"
                    style={STYLE_TEXT_PRIMARY}
                  >
                    {item.file}:{item.line}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const ProblemsDiagnosticsList = /*#__PURE__*/ memoWithDisplayName(
  ProblemsDiagnosticsListInner,
  'ProblemsDiagnosticsList'
);
