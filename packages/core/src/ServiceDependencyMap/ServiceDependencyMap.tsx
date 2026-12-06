'use client';

import { useMemo, useState } from 'react';
import { Share2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BORDER_DIVIDER,
  STYLE_ERROR_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type DependencyHealth = 'healthy' | 'degraded' | 'critical';

export interface DependencyServiceNode {
  id: string;
  name: string;
  x: number;
  y: number;
  rps: number;
  health: DependencyHealth;
}

export interface DependencyServiceEdge {
  id: string;
  from: string;
  to: string;
  rps: number;
}

type ServiceDependencyMapBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface ServiceDependencyMapProps extends ServiceDependencyMapBaseProps {
  /** Positioned service nodes. */
  nodes?: ReadonlyArray<DependencyServiceNode>;
  /** Directed upstream-to-downstream traffic edges. */
  edges?: ReadonlyArray<DependencyServiceEdge>;
  /** Header title. */
  title?: string;
  /** Callback fired when a node is selected. */
  onSelectNode?: (node: DependencyServiceNode) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('service-dependency-map');

const DEFAULT_NODES: ReadonlyArray<DependencyServiceNode> = [
  { id: 'gw', name: 'api-gateway', x: 85, y: 110, rps: 3420, health: 'healthy' },
  { id: 'chk', name: 'checkout-svc', x: 255, y: 65, rps: 1920, health: 'degraded' },
  { id: 'auth', name: 'auth-svc', x: 255, y: 155, rps: 1500, health: 'healthy' },
  { id: 'pay', name: 'payments-svc', x: 430, y: 65, rps: 1140, health: 'critical' },
  { id: 'db', name: 'orders-db', x: 430, y: 155, rps: 2180, health: 'healthy' },
];

const DEFAULT_EDGES: ReadonlyArray<DependencyServiceEdge> = [
  { id: 'e1', from: 'gw', to: 'chk', rps: 1920 },
  { id: 'e2', from: 'gw', to: 'auth', rps: 1500 },
  { id: 'e3', from: 'chk', to: 'pay', rps: 1140 },
  { id: 'e4', from: 'chk', to: 'db', rps: 1480 },
  { id: 'e5', from: 'auth', to: 'db', rps: 700 },
];

function healthStrokeVar(health: DependencyHealth): string {
  if (health === 'critical') return 'var(--prism-error-main)';
  if (health === 'degraded') return 'var(--prism-warning-main)';
  return 'var(--prism-success-main)';
}

function ServiceDependencyMapInner({
  nodes = DEFAULT_NODES,
  edges = DEFAULT_EDGES,
  title = 'Service Dependency Map',
  onSelectNode,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ServiceDependencyMapProps) {
  const override = useComponentOverride('ServiceDependencyMap');
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');

  const nodeMap = useMemo(() => {
    const map = new Map<string, DependencyServiceNode>();
    for (const n of nodes) map.set(n.id, n);
    return map;
  }, [nodes]);

  const activeNode = useMemo(
    () => nodes.find((n) => n.id === selectedId) ?? nodes[0] ?? null,
    [nodes, selectedId]
  );

  const selectNode = (node: DependencyServiceNode) => {
    setSelectedId(node.id);
    onSelectNode?.(node);
  };

  const merged = mergeProps({
    themeTarget: themeProps('ServiceDependencyMap', { nodeCount: nodes.length }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Share2 className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <span className="text-xs font-mono" style={STYLE_TEXT_SECONDARY}>
          {nodes.length} services · {edges.length} links
        </span>
      </div>

      <div className="prism-well rounded-xl p-2 border" style={STYLE_BORDER_DIVIDER}>
        <svg
          role="group"
          aria-label={title}
          viewBox="0 0 520 220"
          className="w-full h-auto prism-contain-box"
        >
          {edges.map((edge) => {
            const src = nodeMap.get(edge.from);
            const dst = nodeMap.get(edge.to);
            if (!src || !dst) return null;
            const highlighted = activeNode?.id === src.id || activeNode?.id === dst.id;
            const mx = (src.x + dst.x) / 2;
            const my = (src.y + dst.y) / 2;
            return (
              <g key={edge.id}>
                <line
                  x1={src.x}
                  y1={src.y}
                  x2={dst.x}
                  y2={dst.y}
                  stroke={highlighted ? 'var(--prism-primary-main)' : 'var(--prism-divider)'}
                  strokeWidth={highlighted ? 2.5 : 1.5}
                />
                <text
                  x={mx}
                  y={my - 5}
                  textAnchor="middle"
                  fontSize="9"
                  fill="var(--prism-text-secondary)"
                >
                  {edge.rps} rps
                </text>
              </g>
            );
          })}

          {nodes.map((node) => {
            const isSelected = activeNode?.id === node.id;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.name} (${node.health}, ${node.rps} rps)`}
                aria-pressed={isSelected}
                onClick={() => selectNode(node)}
                onKeyDown={(e) => {
                  if (!e.nativeEvent.isComposing && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    selectNode(node);
                  }
                }}
                className="cursor-pointer focus-visible:outline-none"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 24 : 21}
                  fill="var(--prism-surface-elevated)"
                  stroke={healthStrokeVar(node.health)}
                  strokeWidth={isSelected ? 3.5 : 2.5}
                />
                <text
                  x={node.x}
                  y={node.y + 3}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="var(--prism-text-primary)"
                >
                  {node.rps}
                </text>
                <text
                  x={node.x}
                  y={node.y + 36}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="var(--prism-text-primary)"
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {activeNode ? (
        <div
          aria-live="polite"
          className="prism-well rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono"
        >
          <span style={STYLE_TEXT_PRIMARY}>
            Selected: <strong>{activeNode.name}</strong>
          </span>
          <span
            style={
              activeNode.health === 'critical'
                ? STYLE_ERROR_MAIN
                : activeNode.health === 'degraded'
                  ? STYLE_WARNING_MAIN
                  : STYLE_SUCCESS_MAIN
            }
          >
            {activeNode.health.toUpperCase()} · {activeNode.rps} req/s
          </span>
        </div>
      ) : null}
    </div>
  );
}

export const ServiceDependencyMap = /*#__PURE__*/ memoWithDisplayName(
  ServiceDependencyMapInner,
  'ServiceDependencyMap'
);
