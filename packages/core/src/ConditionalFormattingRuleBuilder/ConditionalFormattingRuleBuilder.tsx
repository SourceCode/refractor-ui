'use client';

import { useState } from 'react';
import { GitBranch, Plus, X } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_PRIMARY,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type RuleCombinator = 'AND' | 'OR';
export type RuleField = 'shape-text' | 'status' | 'owner' | 'cost' | 'risk';
export type RuleOperator = 'equals' | 'contains' | 'gt' | 'lt';
export type RuleActionTarget = 'fill-tone' | 'border-tone' | 'status-badge';
export type RuleActionTone = 'primary' | 'info' | 'success' | 'warning' | 'error';

export interface ConditionalFormattingRule {
  id: string;
  field: RuleField;
  operator: RuleOperator;
  value: string;
  target: RuleActionTarget;
  tone: RuleActionTone;
}

export interface ConditionalFormattingState {
  combinator: RuleCombinator;
  rules: ReadonlyArray<ConditionalFormattingRule>;
}

type ConditionalFormattingRuleBuilderBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange' | 'defaultValue'>;

export interface ConditionalFormattingRuleBuilderProps extends ConditionalFormattingRuleBuilderBaseProps {
  /** Initial combinator and rule list. */
  defaultValue?: Partial<ConditionalFormattingState>;
  /** Fired whenever combinator or rules change. */
  onChange?: (state: ConditionalFormattingState) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('conditional-formatting-rule-builder');

const DEFAULT_RULES: ReadonlyArray<ConditionalFormattingRule> = [
  {
    id: 'rule-1',
    field: 'status',
    operator: 'equals',
    value: 'Blocked',
    target: 'fill-tone',
    tone: 'error',
  },
  {
    id: 'rule-2',
    field: 'cost',
    operator: 'gt',
    value: '5000',
    target: 'status-badge',
    tone: 'warning',
  },
];

const FIELDS: ReadonlyArray<{ id: RuleField; label: string }> = [
  { id: 'shape-text', label: 'Shape Text' },
  { id: 'status', label: 'Status' },
  { id: 'owner', label: 'Owner' },
  { id: 'cost', label: 'Cost' },
  { id: 'risk', label: 'Risk' },
];

const OPERATORS: ReadonlyArray<{ id: RuleOperator; label: string }> = [
  { id: 'equals', label: 'equals' },
  { id: 'contains', label: 'contains' },
  { id: 'gt', label: '>' },
  { id: 'lt', label: '<' },
];

const TARGETS: ReadonlyArray<{ id: RuleActionTarget; label: string }> = [
  { id: 'fill-tone', label: 'Fill Tone' },
  { id: 'border-tone', label: 'Border Tone' },
  { id: 'status-badge', label: 'Status Badge' },
];

const TONES: ReadonlyArray<RuleActionTone> = ['primary', 'info', 'success', 'warning', 'error'];

function ConditionalFormattingRuleBuilderInner({
  defaultValue,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ConditionalFormattingRuleBuilderProps) {
  const override = useComponentOverride('ConditionalFormattingRuleBuilder');
  const [state, setState] = useState<ConditionalFormattingState>(() => ({
    combinator: defaultValue?.combinator ?? 'AND',
    rules: defaultValue?.rules ? defaultValue.rules.map((r) => ({ ...r })) : DEFAULT_RULES.map((r) => ({ ...r })),
  }));
  const [seq, setSeq] = useState<number>(3);

  const commit = (next: ConditionalFormattingState) => {
    setState(next);
    onChange?.(next);
  };

  const addRule = () => {
    const rule: ConditionalFormattingRule = {
      id: `rule-${seq}`,
      field: 'shape-text',
      operator: 'contains',
      value: '',
      target: 'border-tone',
      tone: 'info',
    };
    setSeq((n) => n + 1);
    commit({ ...state, rules: [...state.rules, rule] });
  };

  const removeRule = (id: string) => {
    commit({ ...state, rules: state.rules.filter((r) => r.id !== id) });
  };

  const updateRule = (id: string, patch: Partial<ConditionalFormattingRule>) => {
    commit({
      ...state,
      rules: state.rules.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    });
  };

  const merged = mergeProps({
    themeTarget: themeProps('ConditionalFormattingRuleBuilder', {
      combinator: state.combinator,
      ruleCount: state.rules.length,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-lg'),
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
          <GitBranch className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_PRIMARY}>
            Conditional Rules
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Rule combinator"
            className="prism-chip p-0.5 rounded-lg border inline-flex items-center gap-0.5"
            style={STYLE_BORDER_DIVIDER}
          >
            {(['AND', 'OR'] as const).map((comb) => {
              const active = state.combinator === comb;
              return (
                <button
                  key={comb}
                  type="button"
                  aria-pressed={active}
                  onClick={() => commit({ ...state, combinator: comb })}
                  className="h-6 px-2 rounded-md text-[11px] font-mono font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                  style={active ? STYLE_BADGE_PRIMARY : STYLE_TEXT_SECONDARY}
                >
                  {comb}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={addRule}
            className="prism-chip h-7 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_BORDER_DIVIDER}
          >
            <Plus className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Add Rule</span>
          </button>
        </div>
      </div>

      <div role="list" aria-label="Conditional formatting rules" className="flex flex-col gap-2">
        {state.rules.length === 0 ? (
          <p className="text-xs text-center py-3" style={STYLE_TEXT_SECONDARY}>
            No rules configured. Add an If / Then rule to style shapes dynamically.
          </p>
        ) : (
          state.rules.map((rule, index) => (
            <div
              key={rule.id}
              role="listitem"
              className="prism-chip rounded-xl p-2.5 border flex flex-col gap-2"
              style={STYLE_BORDER_DIVIDER}
            >
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-mono font-semibold text-[11px] uppercase shrink-0" style={STYLE_PRIMARY_MAIN}>
                  {index === 0 ? 'IF' : state.combinator}
                </span>

                <select
                  aria-label={`Rule ${index + 1} field`}
                  value={rule.field}
                  onChange={(e) => updateRule(rule.id, { field: e.target.value as RuleField })}
                  className="bg-transparent rounded-md px-1.5 py-1 border text-xs cursor-pointer focus-visible:outline-none"
                  style={STYLE_BORDER_DIVIDER}
                >
                  {FIELDS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label={`Rule ${index + 1} operator`}
                  value={rule.operator}
                  onChange={(e) => updateRule(rule.id, { operator: e.target.value as RuleOperator })}
                  className="bg-transparent rounded-md px-1.5 py-1 border text-xs cursor-pointer focus-visible:outline-none"
                  style={STYLE_BORDER_DIVIDER}
                >
                  {OPERATORS.map((op) => (
                    <option key={op.id} value={op.id}>
                      {op.label}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  aria-label={`Rule ${index + 1} value`}
                  placeholder="Value..."
                  value={rule.value}
                  onChange={(e) => updateRule(rule.id, { value: e.target.value })}
                  className="flex-1 min-w-0 bg-transparent rounded-md px-2 py-1 border text-xs focus-visible:outline-none"
                  style={STYLE_BORDER_DIVIDER}
                />

                <button
                  type="button"
                  aria-label={`Remove rule ${index + 1}`}
                  onClick={() => removeRule(rule.id)}
                  className="w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                  style={STYLE_TEXT_SECONDARY}
                >
                  <X className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-mono font-semibold text-[11px] uppercase shrink-0" style={STYLE_TEXT_SECONDARY}>
                  THEN
                </span>

                <select
                  aria-label={`Rule ${index + 1} action target`}
                  value={rule.target}
                  onChange={(e) => updateRule(rule.id, { target: e.target.value as RuleActionTarget })}
                  className="bg-transparent rounded-md px-1.5 py-1 border text-xs cursor-pointer focus-visible:outline-none"
                  style={STYLE_BORDER_DIVIDER}
                >
                  {TARGETS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label={`Rule ${index + 1} action tone`}
                  value={rule.tone}
                  onChange={(e) => updateRule(rule.id, { tone: e.target.value as RuleActionTone })}
                  className="bg-transparent rounded-md px-1.5 py-1 border text-xs capitalize cursor-pointer focus-visible:outline-none"
                  style={STYLE_BORDER_DIVIDER}
                >
                  {TONES.map((tone) => (
                    <option key={tone} value={tone}>
                      {tone}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export const ConditionalFormattingRuleBuilder = /*#__PURE__*/ memoWithDisplayName(
  ConditionalFormattingRuleBuilderInner,
  'ConditionalFormattingRuleBuilder'
);
