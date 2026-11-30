'use client';

import { useState } from 'react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface SymbolMemberEntry {
  readonly id: string;
  readonly name: string;
  readonly signature: string;
  readonly summary: string;
}

export interface SymbolTypeEntry {
  readonly id: string;
  readonly name: string;
  readonly kind: 'class' | 'interface' | 'struct' | 'enum';
  readonly members: ReadonlyArray<SymbolMemberEntry>;
}

export interface SymbolNamespaceEntry {
  readonly id: string;
  readonly name: string;
  readonly types: ReadonlyArray<SymbolTypeEntry>;
}

export interface ObjectBrowserExplorerProps extends BaseProps<HTMLDivElement> {
  /** Hierarchical namespaces -> types -> members reference catalog. */
  namespaces: ReadonlyArray<SymbolNamespaceEntry>;
  /** Fired when a member symbol is selected. */
  onSelectMember?: (member: SymbolMemberEntry) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('object-browser-explorer');

function ObjectBrowserExplorerInner({
  namespaces,
  onSelectMember,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ObjectBrowserExplorerProps) {
  const override = useComponentOverride('ObjectBrowserExplorer');
  const [nsId, setNsId] = useState<string>(namespaces[0]?.id ?? '');
  const activeNs = namespaces.find((n) => n.id === nsId) ?? namespaces[0];
  const [typeId, setTypeId] = useState<string>(activeNs?.types[0]?.id ?? '');
  const activeType = activeNs?.types.find((t) => t.id === typeId) ?? activeNs?.types[0];
  const [memberId, setMemberId] = useState<string>(activeType?.members[0]?.id ?? '');
  const activeMember =
    activeType?.members.find((m) => m.id === memberId) ?? activeType?.members[0];

  const selectNamespace = (nextNs: SymbolNamespaceEntry) => {
    setNsId(nextNs.id);
    const firstType = nextNs.types[0];
    setTypeId(firstType?.id ?? '');
    setMemberId(firstType?.members[0]?.id ?? '');
  };

  const selectType = (nextType: SymbolTypeEntry) => {
    setTypeId(nextType.id);
    setMemberId(nextType.members[0]?.id ?? '');
  };

  const selectMember = (member: SymbolMemberEntry) => {
    setMemberId(member.id);
    onSelectMember?.(member);
  };

  const merged = mergeProps({
    themeTarget: themeProps('ObjectBrowserExplorer'),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden flex flex-col`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Object Browser and Symbol Explorer" {...rest} {...merged}>
      <div className="grid grid-cols-1 md:grid-cols-3 min-h-[190px]">
        <div className="p-2.5 border-b md:border-b-0 md:border-r space-y-1" style={{ borderColor: 'var(--prism-border-divider)' }}>
          <div className="text-[10px] font-semibold uppercase tracking-wide px-1" style={STYLE_TEXT_SECONDARY}>
            Namespaces / Libraries
          </div>
          {namespaces.map((ns) => (
            <button
              key={ns.id}
              type="button"
              aria-pressed={activeNs?.id === ns.id}
              onClick={() => selectNamespace(ns)}
              className={`prism-focus-prismatic w-full text-left px-2.5 py-1 rounded-lg text-xs font-mono truncate cursor-pointer ${
                activeNs?.id === ns.id ? 'prism-btn-primary font-semibold' : 'opacity-85 hover:opacity-100'
              }`}
              style={activeNs?.id === ns.id ? undefined : STYLE_TEXT_PRIMARY}
            >
              {ns.name}
            </button>
          ))}
        </div>

        <div className="p-2.5 border-b md:border-b-0 md:border-r space-y-1" style={{ borderColor: 'var(--prism-border-divider)' }}>
          <div className="text-[10px] font-semibold uppercase tracking-wide px-1" style={STYLE_TEXT_SECONDARY}>
            Classes &amp; Types
          </div>
          {(activeNs?.types ?? []).map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={activeType?.id === t.id}
              onClick={() => selectType(t)}
              className={`prism-focus-prismatic w-full text-left px-2.5 py-1 rounded-lg text-xs font-mono truncate cursor-pointer flex items-center justify-between gap-1 ${
                activeType?.id === t.id ? 'prism-crystal font-semibold' : 'opacity-85 hover:opacity-100'
              }`}
              style={STYLE_TEXT_PRIMARY}
            >
              <span className="truncate">{t.name}</span>
              <span className="text-[10px] opacity-70">{t.kind}</span>
            </button>
          ))}
        </div>

        <div className="p-2.5 space-y-1">
          <div className="text-[10px] font-semibold uppercase tracking-wide px-1" style={STYLE_TEXT_SECONDARY}>
            Members
          </div>
          {(activeType?.members ?? []).map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={activeMember?.id === m.id}
              onClick={() => selectMember(m)}
              className={`prism-focus-prismatic w-full text-left px-2.5 py-1 rounded-lg text-xs font-mono truncate cursor-pointer ${
                activeMember?.id === m.id ? 'prism-crystal font-semibold' : 'opacity-85 hover:opacity-100'
              }`}
              style={STYLE_TEXT_PRIMARY}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      <div
        className="px-3.5 py-2.5 border-t prism-well min-h-[60px]"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        {activeMember ? (
          <>
            <code className="block text-xs font-mono font-semibold" style={STYLE_TEXT_PRIMARY}>
              {activeMember.signature}
            </code>
            <p className="text-[11px] mt-1" style={STYLE_TEXT_SECONDARY}>
              {activeMember.summary}
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}

export const ObjectBrowserExplorer = /*#__PURE__*/ memoWithDisplayName(
  ObjectBrowserExplorerInner,
  'ObjectBrowserExplorer'
);
