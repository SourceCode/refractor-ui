'use client';

import { useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Globe, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type RedirectStatusCode = 301 | 302;
export type DomainSslStatus = 'active' | 'pending' | 'error';

export interface UrlRedirectRule {
  id: string;
  sourcePath: string;
  targetPath: string;
  statusCode: RedirectStatusCode;
}

export interface CustomDomainEntry {
  domain: string;
  primary: boolean;
  sslStatus: DomainSslStatus;
}

export interface UrlRedirectMappingTableProps extends BaseProps<HTMLDivElement> {
  /** Configured 301/302 URL redirect rules. */
  rules?: ReadonlyArray<UrlRedirectRule>;
  /** Custom domains with SSL status and primary forwarding indicator. */
  domains?: ReadonlyArray<CustomDomainEntry>;
  /** Fired when a new redirect rule is added. */
  onAddRule?: (rule: UrlRedirectRule) => void;
  /** Fired when a redirect rule is deleted. */
  onDeleteRule?: (ruleId: string) => void;
  /** Fired when a custom domain is promoted to primary forwarding. */
  onSetPrimaryDomain?: (domain: string) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('url-redirect-mapping-table');
const DEFAULT_RULES: ReadonlyArray<UrlRedirectRule> = /*#__PURE__*/ Object.freeze([
  { id: 'r1', sourcePath: '/old-pricing', targetPath: '/pricing', statusCode: 301 },
  { id: 'r2', sourcePath: '/beta-docs', targetPath: '/docs', statusCode: 302 },
]);

const DEFAULT_DOMAINS: ReadonlyArray<CustomDomainEntry> = /*#__PURE__*/ Object.freeze([
  { domain: 'refractor.design', primary: true, sslStatus: 'active' },
  { domain: 'www.refractor.design', primary: false, sslStatus: 'active' },
  { domain: 'docs.refractor.io', primary: false, sslStatus: 'pending' },
]);

function UrlRedirectMappingTableInner({
  rules: controlledRules,
  domains = DEFAULT_DOMAINS,
  onAddRule,
  onDeleteRule,
  onSetPrimaryDomain,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: UrlRedirectMappingTableProps) {
  const override = useComponentOverride('UrlRedirectMappingTable');
  const [internalRules, setInternalRules] = useState<ReadonlyArray<UrlRedirectRule>>(
    controlledRules ?? DEFAULT_RULES
  );
  const [sourceInput, setSourceInput] = useState<string>('');
  const [targetInput, setTargetInput] = useState<string>('');
  const [codeInput, setCodeInput] = useState<RedirectStatusCode>(301);

  const activeRules = controlledRules ?? internalRules;

  const handleAdd = () => {
    const src = sourceInput.trim();
    const tgt = targetInput.trim();
    if (!src || !tgt) return;
    const nextRule: UrlRedirectRule = {
      id: `rule-${activeRules.length + 1}`,
      sourcePath: src.startsWith('/') ? src : `/${src}`,
      targetPath: tgt.startsWith('/') ? tgt : `/${tgt}`,
      statusCode: codeInput,
    };
    if (controlledRules === undefined) {
      setInternalRules((prev) => [...prev, nextRule]);
    }
    onAddRule?.(nextRule);
    setSourceInput('');
    setTargetInput('');
  };

  const handleInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleAdd();
    }
  };

  const handleDelete = (ruleId: string) => {
    if (controlledRules === undefined) {
      setInternalRules((prev) => prev.filter((r) => r.id !== ruleId));
    }
    onDeleteRule?.(ruleId);
  };

  const merged = mergeProps({
    themeTarget: themeProps('UrlRedirectMappingTable', { ruleCount: activeRules.length }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-4 flex flex-col gap-3.5 w-full max-w-full`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="URL Redirect Mapping and Domains Table" {...rest} {...merged}>
      {/* Custom Domains & SSL Strip */}
      <div className="flex flex-wrap items-center gap-2">
        {domains.map((item) => (
          <div
            key={item.domain}
            className="prism-well rounded-full px-3 py-1 inline-flex items-center gap-1.5 text-xs"
          >
            <Globe aria-hidden="true" className="w-3.5 h-3.5 shrink-0" style={STYLE_TEXT_SECONDARY} />
            <span className="font-mono font-medium" style={STYLE_TEXT_PRIMARY}>
              {item.domain}
            </span>
            <span
              className="inline-flex items-center gap-0.5 text-[10px] font-mono uppercase"
              style={item.sslStatus === 'active' ? STYLE_SUCCESS_MAIN : STYLE_WARNING_MAIN}
            >
              <ShieldCheck aria-hidden="true" className="w-3 h-3" />
              {item.sslStatus}
            </span>
            {item.primary ? (
              <span className="prism-btn-primary px-2 py-0.5 rounded-full text-[10px] font-semibold">
                Primary
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onSetPrimaryDomain?.(item.domain)}
                className="prism-btn-secondary prism-focus-ring px-2 py-0.5 rounded-full text-[10px] cursor-pointer"
              >
                Set Primary
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add Redirect Rule Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          aria-label="Source path"
          placeholder="/legacy-path"
          value={sourceInput}
          onChange={(e) => setSourceInput(e.target.value)}
          onKeyDown={handleInputKeyDown}
          className="prism-input prism-focus-ring flex-1 min-w-[120px] px-2.5 py-1.5 rounded-lg text-xs font-mono"
          style={STYLE_TEXT_PRIMARY}
        />
        <input
          type="text"
          aria-label="Target path"
          placeholder="/new-destination"
          value={targetInput}
          onChange={(e) => setTargetInput(e.target.value)}
          onKeyDown={handleInputKeyDown}
          className="prism-input prism-focus-ring flex-1 min-w-[120px] px-2.5 py-1.5 rounded-lg text-xs font-mono"
          style={STYLE_TEXT_PRIMARY}
        />
        <select
          aria-label="Redirect HTTP status code"
          value={codeInput}
          onChange={(e) => setCodeInput(Number(e.target.value) === 302 ? 302 : 301)}
          className="prism-input prism-focus-ring px-2.5 py-1.5 rounded-lg text-xs font-mono"
          style={STYLE_TEXT_PRIMARY}
        >
          <option value={301}>301 Permanent</option>
          <option value={302}>302 Temporary</option>
        </select>
        <button
          type="button"
          onClick={handleAdd}
          className="prism-btn-primary prism-focus-ring px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
        >
          <Plus aria-hidden="true" className="w-3.5 h-3.5" />
          <span>Add Rule</span>
        </button>
      </div>

      {/* Redirect Mapping Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b" style={STYLE_BORDER_DIVIDER}>
              <th className="py-2 pr-3 font-semibold" style={STYLE_TEXT_SECONDARY}>Source Path</th>
              <th className="py-2 pr-3 font-semibold" style={STYLE_TEXT_SECONDARY}>Target Path</th>
              <th className="py-2 pr-3 font-semibold" style={STYLE_TEXT_SECONDARY}>Status</th>
              <th className="py-2 text-right font-semibold" style={STYLE_TEXT_SECONDARY}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {activeRules.map((rule) => (
              <tr key={rule.id} className="border-b last:border-b-0" style={STYLE_BORDER_DIVIDER}>
                <td className="py-2 pr-3 font-mono" style={STYLE_TEXT_PRIMARY}>{rule.sourcePath}</td>
                <td className="py-2 pr-3 font-mono" style={STYLE_TEXT_PRIMARY}>{rule.targetPath}</td>
                <td className="py-2 pr-3">
                  <span className="prism-well px-2 py-0.5 rounded-full font-mono text-[11px]" style={STYLE_TEXT_PRIMARY}>
                    {rule.statusCode}
                  </span>
                </td>
                <td className="py-2 text-right">
                  <button
                    type="button"
                    aria-label={`Delete redirect ${rule.sourcePath}`}
                    onClick={() => handleDelete(rule.id)}
                    className="prism-btn-secondary prism-focus-ring p-1 rounded-lg cursor-pointer"
                  >
                    <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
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

export const UrlRedirectMappingTable = /*#__PURE__*/ memoWithDisplayName(
  UrlRedirectMappingTableInner,
  'UrlRedirectMappingTable'
);
