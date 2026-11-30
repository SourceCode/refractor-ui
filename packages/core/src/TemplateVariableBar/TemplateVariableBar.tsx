'use client';

import { useState } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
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

export interface TemplateVariableDef {
  key: string;
  label: string;
  options: ReadonlyArray<string>;
  defaultValue: string;
}

type TemplateVariableBarBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface TemplateVariableBarProps extends TemplateVariableBarBaseProps {
  /** Dynamic template variable definitions (e.g. env, region, service). */
  variables?: ReadonlyArray<TemplateVariableDef>;
  /** Fired whenever any template variable value changes. */
  onChange?: (values: Record<string, string>) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('template-variable-bar');

const DEFAULT_VARIABLES: ReadonlyArray<TemplateVariableDef> = [
  { key: 'env', label: 'env', options: ['prod', 'staging', 'dev', '*'], defaultValue: 'prod' },
  { key: 'region', label: 'region', options: ['us-west-2', 'us-east-1', 'eu-central-1', '*'], defaultValue: 'us-west-2' },
  { key: 'service', label: 'service', options: ['*', 'checkout-api', 'auth-svc', 'payments-worker'], defaultValue: '*' },
];

function buildInitialMap(vars: ReadonlyArray<TemplateVariableDef>): Record<string, string> {
  const map: Record<string, string> = {};
  for (const v of vars) {
    map[v.key] = v.defaultValue;
  }
  return map;
}

function TemplateVariableBarInner({
  variables = DEFAULT_VARIABLES,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: TemplateVariableBarProps) {
  const override = useComponentOverride('TemplateVariableBar');
  const [values, setValues] = useState<Record<string, string>>(() => buildInitialMap(variables));

  const updateVar = (key: string, val: string) => {
    const next = { ...values, [key]: val };
    setValues(next);
    onChange?.(next);
  };

  const resetAll = () => {
    const defaults = buildInitialMap(variables);
    setValues(defaults);
    onChange?.(defaults);
  };

  const merged = mergeProps({
    themeTarget: themeProps('TemplateVariableBar', { count: variables.length }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-3 flex flex-wrap items-center gap-2'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center gap-1.5 mr-1">
        <SlidersHorizontal className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
          Scope
        </span>
      </div>

      {variables.map((v) => {
        const current = Object.prototype.hasOwnProperty.call(values, v.key)
          ? values[v.key] ?? v.defaultValue
          : v.defaultValue;
        return (
          <label
            key={v.key}
            className="prism-chip rounded-xl px-2.5 py-1 flex items-center gap-1.5 text-xs border"
            style={STYLE_BORDER_DIVIDER}
          >
            <span className="font-mono font-semibold" style={STYLE_PRIMARY_MAIN}>
              {v.label}:
            </span>
            <select
              aria-label={`Template variable ${v.label}`}
              value={current}
              onChange={(e) => updateVar(v.key, e.target.value)}
              className="bg-transparent font-mono font-medium text-xs focus-visible:outline-none cursor-pointer"
              style={STYLE_TEXT_PRIMARY}
            >
              {v.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        );
      })}

      <button
        type="button"
        onClick={resetAll}
        className="prism-chip ml-auto px-2.5 py-1 rounded-xl text-xs font-medium flex items-center gap-1 cursor-pointer"
        style={STYLE_TEXT_SECONDARY}
      >
        <RotateCcw className="w-3 h-3" aria-hidden="true" />
        <span>Reset</span>
      </button>
    </div>
  );
}

export const TemplateVariableBar = /*#__PURE__*/ memoWithDisplayName(
  TemplateVariableBarInner,
  'TemplateVariableBar'
);
