'use client';

import { useState } from 'react';
import { Code2, Save } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type CodeInjectionScope = 'head' | 'footer' | 'css';

export interface CustomCodeSnippets {
  head: string;
  footer: string;
  css: string;
}

type CodeInjectionBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface CustomCodeInjectionDrawerProps extends CodeInjectionBaseProps {
  /** Controlled scoped code snippets (`head`, `footer`, `css`). */
  value?: CustomCodeSnippets;
  /** Initial code snippets when uncontrolled. */
  defaultValue?: CustomCodeSnippets;
  /** Fired whenever code in any scope changes. */
  onChange?: (next: CustomCodeSnippets) => void;
  /** Fired when Save Changes is clicked. */
  onSave?: (snippets: CustomCodeSnippets) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('custom-code-injection-drawer');
const DEFAULT_SNIPPETS: CustomCodeSnippets = {
  head: '<!-- Analytics or verification meta tags -->\n<meta name="theme-color" content="var(--prism-bg-start)" />',
  footer: '<!-- Deferred footer embed scripts -->',
  css: '/* Live CSS Overrides */\n.hero-section { letter-spacing: -0.02em; }',
};

const SCOPE_LABELS: Record<CodeInjectionScope, string> = {
  head: '<head> Scripts',
  footer: 'Footer Embeds',
  css: 'Live CSS',
};

function CustomCodeInjectionDrawerInner({
  value: controlledValue,
  defaultValue = DEFAULT_SNIPPETS,
  onChange,
  onSave,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: CustomCodeInjectionDrawerProps) {
  const override = useComponentOverride('CustomCodeInjectionDrawer');
  const [internalValue, setInternalValue] = useState<CustomCodeSnippets>(defaultValue);
  const [activeScope, setActiveScope] = useState<CodeInjectionScope>('head');

  const snippets = controlledValue ?? internalValue;

  const updateActiveCode = (nextCode: string) => {
    const next: CustomCodeSnippets = { ...snippets, [activeScope]: nextCode };
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('CustomCodeInjectionDrawer', { activeScope }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Custom Code Injection Drawer" {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Code2 aria-hidden="true" className="w-4 h-4 shrink-0" style={STYLE_TEXT_PRIMARY} />
          <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
            Custom Code Injection
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSave?.(snippets)}
          className="prism-btn-primary prism-focus-ring px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Save aria-hidden="true" className="w-3.5 h-3.5" />
          <span>Save Code</span>
        </button>
      </div>

      <div role="tablist" aria-label="Code injection scopes" className="prism-well p-1 rounded-full inline-flex flex-wrap gap-1 self-start">
        {(['head', 'footer', 'css'] as const).map((scope) => (
          <button
            key={scope}
            type="button"
            role="tab"
            aria-selected={activeScope === scope}
            onClick={() => setActiveScope(scope)}
            className={cx(
              'prism-focus-ring px-3 py-1 rounded-full text-xs font-medium cursor-pointer',
              activeScope === scope ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
            )}
          >
            {SCOPE_LABELS[scope]}
          </button>
        ))}
      </div>

      <textarea
        rows={6}
        spellCheck={false}
        aria-label={`${SCOPE_LABELS[activeScope]} editor`}
        value={snippets[activeScope]}
        onChange={(e) => updateActiveCode(e.target.value)}
        className="prism-input prism-focus-ring w-full rounded-xl p-3 font-mono text-xs leading-relaxed resize-y"
        style={STYLE_TEXT_PRIMARY}
      />

      <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
        Scope: {SCOPE_LABELS[activeScope]} · {snippets[activeScope].length} chars
      </span>
    </div>
  );
}

export const CustomCodeInjectionDrawer = /*#__PURE__*/ memoWithDisplayName(
  CustomCodeInjectionDrawerInner,
  'CustomCodeInjectionDrawer'
);
