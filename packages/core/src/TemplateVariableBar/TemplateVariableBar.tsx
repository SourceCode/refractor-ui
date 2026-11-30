'use client';

import { useState } from 'react';
import { ChevronDown, RotateCcw, SlidersHorizontal } from 'lucide-react';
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
      <div className="flex items-center gap-1.5 mr-1 h-8">
        <SlidersHorizontal
          className="w-4 h-4 block shrink-0 prism-contain-box"
          style={STYLE_PRIMARY_MAIN}
          aria-hidden="true"
        />
        <span
          className="text-xs font-semibold uppercase tracking-wider leading-none"
          style={STYLE_TEXT_SECONDARY}
        >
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
            className="prism-chip h-8 rounded-xl px-3 inline-flex items-center gap-1.5 text-xs leading-none border"
            style={STYLE_BORDER_DIVIDER}
          >
            <span className="font-mono font-semibold leading-none shrink-0" style={STYLE_PRIMARY_MAIN}>
              {v.label}:
            </span>
            <span className="relative inline-flex items-center h-full">
              <select
                aria-label={`Template variable ${v.label}`}
                value={current}
                onChange={(e) => updateVar(v.key, e.target.value)}
                className="appearance-none bg-transparent font-mono font-medium text-xs leading-none h-full py-0 pl-0 pr-4 focus-visible:outline-none cursor-pointer"
                style={STYLE_TEXT_PRIMARY}
              >
                {v.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="w-3 h-3 pointer-events-none shrink-0 absolute right-0 top-1/2 -translate-y-1/2 opacity-70 prism-contain-box"
                style={STYLE_TEXT_SECONDARY}
              />
            </span>
          </label>
        );
      })}

      <button
        type="button"
        onClick={resetAll}
        className="prism-chip ml-auto h-8 px-3 rounded-xl text-xs font-medium leading-none inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        style={STYLE_TEXT_SECONDARY}
      >
        <RotateCcw className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
        <span className="leading-none">Reset</span>
      </button>
    </div>
  );
}

export const TemplateVariableBar = /*#__PURE__*/ memoWithDisplayName(
  TemplateVariableBarInner,
  'TemplateVariableBar'
);
