'use client';

import { useState } from 'react';
import { BookOpen, Plus } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_INFO,
  STYLE_BADGE_PRIMARY,
  STYLE_BADGE_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type NotebookCellKind = 'markdown' | 'chart' | 'log' | 'trace';

export interface InvestigationCell {
  id: string;
  kind: NotebookCellKind;
  title: string;
  content: string;
  timeframe?: string;
}

type InvestigationNotebookBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface InvestigationNotebookProps extends InvestigationNotebookBaseProps {
  /** Notebook document title. */
  title?: string;
  /** Initial cells mixing Markdown notes with live chart/log/trace queries. */
  initialCells?: ReadonlyArray<InvestigationCell>;
  /** Shared synced timeframe badge. */
  timeframeLabel?: string;
  /** Callback fired whenever a new cell is appended. */
  onAddCell?: (cell: InvestigationCell) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('investigation-notebook');

const DEFAULT_CELLS: ReadonlyArray<InvestigationCell> = [
  {
    id: 'nb-1',
    kind: 'markdown',
    title: 'Hypothesis',
    content: 'Checkout 504 timeouts correlate with Stripe gateway pool exhaustion after the 19:22 UTC config rollout.',
  },
  {
    id: 'nb-2',
    kind: 'chart',
    title: 'P99 Latency by Upstream',
    content: 'p99:trace.http.request.duration{service:checkout} by {upstream}',
    timeframe: '19:15 - 19:45 UTC',
  },
  {
    id: 'nb-3',
    kind: 'log',
    title: 'Error Log Stream',
    content: 'service:checkout-svc status:error "Stripe gateway timeout"',
    timeframe: '19:15 - 19:45 UTC',
  },
];

function cellBadgeStyle(kind: NotebookCellKind) {
  if (kind === 'chart') return STYLE_BADGE_PRIMARY;
  if (kind === 'log') return STYLE_BADGE_WARNING;
  return STYLE_BADGE_INFO;
}

function InvestigationNotebookInner({
  title = 'INC-4821 Root Cause Investigation',
  initialCells = DEFAULT_CELLS,
  timeframeLabel = 'Synced: 19:15 - 19:45 UTC',
  onAddCell,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: InvestigationNotebookProps) {
  const override = useComponentOverride('InvestigationNotebook');
  const [cells, setCells] = useState<InvestigationCell[]>([...initialCells]);

  const addCell = (kind: NotebookCellKind) => {
    const newCell: InvestigationCell = {
      id: `nb-${cells.length + 1}`,
      kind,
      title: `New ${kind.toUpperCase()} Cell`,
      content:
        kind === 'markdown'
          ? 'Add investigation notes or mitigation steps...'
          : kind === 'trace'
            ? 'trace_id:tr-7821-9b0c service:checkout-svc'
            : kind === 'log'
              ? 'service:checkout-svc status:error'
              : 'avg:system.cpu.user{env:prod} by {host}',
      timeframe: kind === 'markdown' ? undefined : '19:15 - 19:45 UTC',
    };
    setCells((prev) => [...prev, newCell]);
    onAddCell?.(newCell);
  };

  const merged = mergeProps({
    themeTarget: themeProps('InvestigationNotebook', { cellCount: cells.length }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <span className="prism-chip px-2 py-0.5 rounded-lg text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {timeframeLabel}
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {cells.map((cell) => (
          <div
            key={cell.id}
            className="prism-well rounded-xl p-3 border flex flex-col gap-1.5"
            style={STYLE_BORDER_DIVIDER}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase" style={cellBadgeStyle(cell.kind)}>
                  {cell.kind}
                </span>
                <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>
                  {cell.title}
                </span>
              </div>
              {cell.timeframe ? (
                <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
                  {cell.timeframe}
                </span>
              ) : null}
            </div>
            {cell.kind === 'markdown' ? (
              <p className="text-xs leading-relaxed" style={STYLE_TEXT_SECONDARY}>
                {cell.content}
              </p>
            ) : (
              <code className="text-xs font-mono" style={STYLE_TEXT_PRIMARY}>
                {cell.content}
              </code>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
        {(['markdown', 'chart', 'log', 'trace'] as const).map((kind) => (
          <button
            key={kind}
            type="button"
            onClick={() => addCell(kind)}
            className="prism-chip px-2.5 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer capitalize"
            style={STYLE_PRIMARY_MAIN}
          >
            <Plus className="w-3 h-3" aria-hidden="true" />
            <span>Add {kind}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export const InvestigationNotebook = /*#__PURE__*/ memoWithDisplayName(
  InvestigationNotebookInner,
  'InvestigationNotebook'
);
