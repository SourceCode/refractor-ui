'use client';

import { useMemo, useState } from 'react';
import { Code2, Plus, X } from 'lucide-react';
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

export type MetricAggregation = 'avg' | 'p99' | 'p95' | 'sum' | 'max';

export interface MetricQueryState {
  aggregation: MetricAggregation;
  metric: string;
  tags: ReadonlyArray<string>;
  groupBy: string;
  expression: string;
}

type MetricTagQueryBuilderBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface MetricTagQueryBuilderProps extends MetricTagQueryBuilderBaseProps {
  /** Available metric names. */
  availableMetrics?: ReadonlyArray<string>;
  /** Available group-by facets. */
  availableGroupBy?: ReadonlyArray<string>;
  /** Initial aggregation function. */
  defaultAggregation?: MetricAggregation;
  /** Initial metric name. */
  defaultMetric?: string;
  /** Initial tag filters (e.g. 'env:prod'). */
  defaultTags?: ReadonlyArray<string>;
  /** Initial group-by facet. */
  defaultGroupBy?: string;
  /** Callback fired whenever the structured query changes. */
  onChange?: (query: MetricQueryState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('metric-tag-query-builder');

const DEFAULT_METRICS: ReadonlyArray<string> = [
  'system.cpu.user',
  'trace.http.request.duration',
  'kubernetes.memory.usage',
  'aws.elb.httpcode_elb_5xx',
];

const DEFAULT_GROUP_BY: ReadonlyArray<string> = ['host', 'service', 'region', 'cluster', 'status_code'];

const AGGREGATIONS: ReadonlyArray<MetricAggregation> = ['avg', 'p99', 'p95', 'sum', 'max'];

function buildExpression(agg: MetricAggregation, metric: string, tags: ReadonlyArray<string>, groupBy: string): string {
  const tagExpr = tags.length > 0 ? tags.join(',') : '*';
  return `${agg}:${metric}{${tagExpr}} by {${groupBy}}`;
}

function MetricTagQueryBuilderInner({
  availableMetrics = DEFAULT_METRICS,
  availableGroupBy = DEFAULT_GROUP_BY,
  defaultAggregation = 'p99',
  defaultMetric = 'trace.http.request.duration',
  defaultTags = ['env:prod', 'region:us-west-2'],
  defaultGroupBy = 'service',
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: MetricTagQueryBuilderProps) {
  const override = useComponentOverride('MetricTagQueryBuilder');
  const [aggregation, setAggregation] = useState<MetricAggregation>(defaultAggregation);
  const [metric, setMetric] = useState<string>(defaultMetric);
  const [tags, setTags] = useState<string[]>([...defaultTags]);
  const [groupBy, setGroupBy] = useState<string>(defaultGroupBy);
  const [tagInput, setTagInput] = useState<string>('');

  const expression = useMemo(
    () => buildExpression(aggregation, metric, tags, groupBy),
    [aggregation, metric, tags, groupBy]
  );

  const notify = (nextAgg: MetricAggregation, nextMetric: string, nextTags: string[], nextGroup: string) => {
    onChange?.({
      aggregation: nextAgg,
      metric: nextMetric,
      tags: nextTags,
      groupBy: nextGroup,
      expression: buildExpression(nextAgg, nextMetric, nextTags, nextGroup),
    });
  };

  const addTag = () => {
    const cleaned = tagInput.trim();
    if (!cleaned || tags.includes(cleaned)) return;
    const nextTags = [...tags, cleaned];
    setTags(nextTags);
    setTagInput('');
    notify(aggregation, metric, nextTags, groupBy);
  };

  const removeTag = (target: string) => {
    const nextTags = tags.filter((t) => t !== target);
    setTags(nextTags);
    notify(aggregation, metric, nextTags, groupBy);
  };

  const merged = mergeProps({
    themeTarget: themeProps('MetricTagQueryBuilder', { aggregation }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <Code2 className="w-4 h-4 shrink-0" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
        <select
          aria-label="Metric aggregation"
          value={aggregation}
          onChange={(e) => {
            const val = e.target.value as MetricAggregation;
            setAggregation(val);
            notify(val, metric, tags, groupBy);
          }}
          className="prism-chip rounded-lg px-2 py-1 font-mono font-semibold cursor-pointer"
          style={STYLE_PRIMARY_MAIN}
        >
          {AGGREGATIONS.map((agg) => (
            <option key={agg} value={agg}>
              {agg}
            </option>
          ))}
        </select>

        <select
          aria-label="Metric name"
          value={metric}
          onChange={(e) => {
            const val = e.target.value;
            setMetric(val);
            notify(aggregation, val, tags, groupBy);
          }}
          className="prism-input rounded-lg px-2.5 py-1 font-mono text-xs border flex-1 min-w-[160px]"
          style={STYLE_BORDER_DIVIDER}
        >
          {availableMetrics.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <span className="font-mono font-semibold" style={STYLE_TEXT_SECONDARY}>
          by
        </span>
        <select
          aria-label="Group by facet"
          value={groupBy}
          onChange={(e) => {
            const val = e.target.value;
            setGroupBy(val);
            notify(aggregation, metric, tags, val);
          }}
          className="prism-chip rounded-lg px-2 py-1 font-mono text-xs cursor-pointer"
          style={STYLE_TEXT_PRIMARY}
        >
          {availableGroupBy.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="prism-chip rounded-lg px-2 py-0.5 text-xs font-mono leading-none inline-flex items-center gap-1"
            style={STYLE_TEXT_PRIMARY}
          >
            <span className="leading-none">{tag}</span>
            <button
              type="button"
              aria-label={`Remove tag ${tag}`}
              onClick={() => removeTag(tag)}
              className="w-4 h-4 p-0 rounded-full inline-flex items-center justify-center shrink-0 cursor-pointer opacity-75 hover:opacity-100"
            >
              <X className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
            </button>
          </span>
        ))}
        <div className="flex items-center gap-1">
          <input
            type="text"
            aria-label="Add metric tag filter"
            placeholder="key:value"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (!e.nativeEvent.isComposing && e.key === 'Enter') {
                e.preventDefault();
                addTag();
              }
            }}
            className="prism-input rounded-lg px-2 py-1 text-xs font-mono w-28 border"
            style={STYLE_BORDER_DIVIDER}
          />
          <button
            type="button"
            aria-label="Add tag"
            disabled={!tagInput.trim()}
            onClick={addTag}
            className="prism-chip p-1 rounded-lg cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_PRIMARY_MAIN}
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="prism-well rounded-xl px-3 py-2 flex items-center justify-between gap-2">
        <code className="text-xs font-mono truncate" style={STYLE_TEXT_PRIMARY}>
          {expression}
        </code>
      </div>
    </div>
  );
}

export const MetricTagQueryBuilder = /*#__PURE__*/ memoWithDisplayName(
  MetricTagQueryBuilderInner,
  'MetricTagQueryBuilder'
);
