'use client';

import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface CompilerFlagOption {
  readonly id: string;
  readonly label: string;
  readonly kind: 'boolean' | 'enum';
  readonly flag: string;
  readonly value: boolean | string;
  readonly choices?: ReadonlyArray<{ readonly label: string; readonly flagValue: string }>;
}

type CompilerFlagMatrixBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface CompilerFlagMatrixProps extends CompilerFlagMatrixBaseProps {
  /** Base executable or command prefix (default: `'clang++'`). */
  executable?: string;
  /** Compiler / CLI flag definitions and current values. */
  options: ReadonlyArray<CompilerFlagOption>;
  /** Fired whenever a flag checkbox or dropdown changes. */
  onChange: (next: CompilerFlagOption[]) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('compiler-flag-matrix');

export function buildCompilerCommandLine(
  executable: string,
  options: ReadonlyArray<CompilerFlagOption>
): string {
  const parts: string[] = [executable.trim() || 'cc'];
  for (const opt of options) {
    if (opt.kind === 'boolean') {
      if (opt.value === true && opt.flag.trim()) {
        parts.push(opt.flag.trim());
      }
    } else if (typeof opt.value === 'string' && opt.value.trim()) {
      parts.push(`${opt.flag}${opt.value.trim()}`);
    }
  }
  return parts.join(' ');
}

function CompilerFlagMatrixInner({
  executable = 'clang++',
  options,
  onChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: CompilerFlagMatrixProps) {
  const override = useComponentOverride('CompilerFlagMatrix');
  const commandLine = buildCompilerCommandLine(executable, options);

  const updateOption = (id: string, value: boolean | string) => {
    onChange(options.map((opt) => (opt.id === id ? { ...opt, value } : opt)));
  };

  const merged = mergeProps({
    themeTarget: themeProps('CompilerFlagMatrix'),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 space-y-3`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Compiler Flag Matrix" {...rest} {...merged}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map((opt) =>
          opt.kind === 'boolean' ? (
            <label
              key={opt.id}
              className="prism-well rounded-xl px-3 py-2 flex items-center gap-2 text-xs cursor-pointer"
              style={STYLE_TEXT_PRIMARY}
            >
              <input
                type="checkbox"
                checked={opt.value === true}
                onChange={(e) => updateOption(opt.id, e.target.checked)}
              />
              <span className="font-medium truncate">{opt.label}</span>
              <span className="ml-auto font-mono text-[10px]" style={STYLE_TEXT_SECONDARY}>
                {opt.flag}
              </span>
            </label>
          ) : (
            <label
              key={opt.id}
              className="prism-well rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs"
              style={STYLE_TEXT_PRIMARY}
            >
              <span className="font-medium truncate">{opt.label}</span>
              <select
                aria-label={opt.label}
                value={String(opt.value)}
                onChange={(e) => updateOption(opt.id, e.target.value)}
                className="prism-crystal prism-focus-prismatic rounded-lg px-2 py-0.5 text-xs font-mono cursor-pointer"
                style={STYLE_TEXT_PRIMARY}
              >
                {(opt.choices ?? []).map((c) => (
                  <option key={c.flagValue} value={c.flagValue}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
          )
        )}
      </div>

      <div className="space-y-1">
        <span className="text-[11px] font-semibold uppercase tracking-wide" style={STYLE_TEXT_SECONDARY}>
          Command Line Preview
        </span>
        <code
          data-testid="compiler-command-preview"
          className="block prism-well rounded-xl px-3 py-2 text-xs font-mono overflow-x-auto select-all"
          style={STYLE_TEXT_PRIMARY}
        >
          {commandLine}
        </code>
      </div>
    </div>
  );
}

export const CompilerFlagMatrix = /*#__PURE__*/ memoWithDisplayName(
  CompilerFlagMatrixInner,
  'CompilerFlagMatrix'
);
