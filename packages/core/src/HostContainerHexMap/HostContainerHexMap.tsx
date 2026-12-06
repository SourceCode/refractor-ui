'use client';

import { useMemo, useState } from 'react';
import { Cpu, ZoomIn, ZoomOut } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { clampNumber } from '../utils/sanitize';
import {
  STYLE_BG_ERROR,
  STYLE_BG_SUCCESS,
  STYLE_BG_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_ERROR_MAIN,
  STYLE_PRIMARY_MAIN,
  STYLE_SUCCESS_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
  STYLE_WARNING_MAIN,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type HexMetricMode = 'cpu' | 'memory' | 'error';

export interface HexHostNode {
  id: string;
  hostname: string;
  cluster: string;
  cpuPct: number;
  memoryPct: number;
  errorRatePct: number;
  containers: number;
}

type HostContainerHexMapBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface HostContainerHexMapProps extends HostContainerHexMapBaseProps {
  /** Hosts grouped by cluster into hexagonal tiles. */
  hosts?: ReadonlyArray<HexHostNode>;
  /** Active shading metric ('cpu' | 'memory' | 'error'). */
  defaultMetric?: HexMetricMode;
  /** Panel title. */
  title?: string;
  /** Callback invoked when a host hexagon is selected. */
  onSelectHost?: (host: HexHostNode) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('host-container-hex-map');

const DEFAULT_HOSTS: ReadonlyArray<HexHostNode> = [
  { id: 'h-1', hostname: 'prod-us-east-01', cluster: 'us-east-1', cpuPct: 42, memoryPct: 58, errorRatePct: 0.2, containers: 18 },
  { id: 'h-2', hostname: 'prod-us-east-02', cluster: 'us-east-1', cpuPct: 78, memoryPct: 71, errorRatePct: 1.4, containers: 22 },
  { id: 'h-3', hostname: 'prod-us-east-03', cluster: 'us-east-1', cpuPct: 91, memoryPct: 84, errorRatePct: 4.8, containers: 26 },
  { id: 'h-4', hostname: 'prod-us-west-01', cluster: 'us-west-2', cpuPct: 35, memoryPct: 49, errorRatePct: 0.1, containers: 14 },
  { id: 'h-5', hostname: 'prod-us-west-02', cluster: 'us-west-2', cpuPct: 64, memoryPct: 68, errorRatePct: 0.9, containers: 19 },
  { id: 'h-6', hostname: 'prod-eu-cent-01', cluster: 'eu-central-1', cpuPct: 28, memoryPct: 44, errorRatePct: 0.0, containers: 12 },
];

function getMetricValue(host: HexHostNode, metric: HexMetricMode): number {
  if (metric === 'cpu') return clampNumber(host.cpuPct, 0, 100);
  if (metric === 'memory') return clampNumber(host.memoryPct, 0, 100);
  return clampNumber(host.errorRatePct, 0, 100);
}

function getMetricTone(metric: HexMetricMode, value: number): 'ok' | 'warning' | 'critical' {
  if (metric === 'error') {
    if (value >= 3) return 'critical';
    if (value >= 1) return 'warning';
    return 'ok';
  }
  if (value >= 85) return 'critical';
  if (value >= 65) return 'warning';
  return 'ok';
}

function getToneFill(tone: 'ok' | 'warning' | 'critical'): string {
  if (tone === 'critical') return 'var(--prism-error-main)';
  if (tone === 'warning') return 'var(--prism-warning-main)';
  return 'var(--prism-success-main)';
}

function hexPoints(cxPos: number, cyPos: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${(cxPos + r * Math.cos(angle)).toFixed(1)},${(cyPos + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function HostContainerHexMapInner({
  hosts = DEFAULT_HOSTS,
  defaultMetric = 'cpu',
  title = 'Host & Container Hex Map',
  onSelectHost,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: HostContainerHexMapProps) {
  const override = useComponentOverride('HostContainerHexMap');
  const [metric, setMetric] = useState<HexMetricMode>(defaultMetric);
  const [zoom, setZoom] = useState<number>(1);
  const [selectedId, setSelectedId] = useState<string | null>(hosts[0]?.id ?? null);

  const grouped = useMemo(() => {
    const map = new Map<string, HexHostNode[]>();
    for (const host of hosts) {
      const list = map.get(host.cluster) ?? [];
      list.push(host);
      map.set(host.cluster, list);
    }
    return Array.from(map.entries());
  }, [hosts]);

  const selectedHost = useMemo(
    () => hosts.find((h) => h.id === selectedId) ?? hosts[0] ?? null,
    [hosts, selectedId]
  );

  const merged = mergeProps({
    themeTarget: themeProps('HostContainerHexMap', { metric, empty: hosts.length === 0 }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-4'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  const handleSelect = (host: HexHostNode) => {
    setSelectedId(host.id);
    onSelectHost?.(host);
  };

  const radius = Math.round(24 * zoom);

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            {title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(['cpu', 'memory', 'error'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={metric === mode}
              onClick={() => setMetric(mode)}
              className="prism-chip px-2.5 py-1 text-xs font-medium rounded-lg cursor-pointer uppercase"
              style={metric === mode ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
            >
              {mode}
            </button>
          ))}
          <button
            type="button"
            aria-label="Zoom out hex map"
            disabled={zoom <= 0.75}
            onClick={() => setZoom((z) => clampNumber(Number((z - 0.25).toFixed(2)), 0.75, 1.5))}
            className="prism-chip p-1.5 rounded-lg cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_TEXT_SECONDARY}
          >
            <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Zoom in hex map"
            disabled={zoom >= 1.5}
            onClick={() => setZoom((z) => clampNumber(Number((z + 0.25).toFixed(2)), 0.75, 1.5))}
            className="prism-chip p-1.5 rounded-lg cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={STYLE_TEXT_SECONDARY}
          >
            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {hosts.length === 0 ? (
        <div role="status" className="prism-well rounded-xl p-6 text-center text-xs" style={STYLE_TEXT_SECONDARY}>
          No active hosts reported in this cluster scope.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {grouped.map(([clusterName, clusterHosts]) => {
            const cols = Math.min(3, clusterHosts.length);
            const rows = Math.ceil(clusterHosts.length / 3);
            const svgW = Math.max(180, cols * (radius * 2 + 12) + 24);
            const svgH = Math.max(88, rows * (radius * 2 + 12) + 24);
            return (
              <div key={clusterName} className="prism-well rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold" style={STYLE_TEXT_PRIMARY}>
                    {clusterName}
                  </span>
                  <span style={STYLE_TEXT_SECONDARY}>{clusterHosts.length} hosts</span>
                </div>
                <svg
                  role="group"
                  aria-label={`${clusterName} host hex grid`}
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full h-auto prism-contain-box"
                >
                  {clusterHosts.map((host, idx) => {
                    const col = idx % 3;
                    const row = Math.floor(idx / 3);
                    const cxPos = 20 + radius + col * (radius * 2 + 8) + (row % 2 === 1 ? radius : 0);
                    const cyPos = 16 + radius + row * (radius * 1.8 + 8);
                    const val = getMetricValue(host, metric);
                    const tone = getMetricTone(metric, val);
                    const isSelected = selectedHost?.id === host.id;
                    return (
                      <g
                        key={host.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${host.hostname} ${metric} ${val}%`}
                        aria-pressed={isSelected}
                        onClick={() => handleSelect(host)}
                        onKeyDown={(e) => {
                          if (!e.nativeEvent.isComposing && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            handleSelect(host);
                          }
                        }}
                        className="cursor-pointer focus-visible:outline-none"
                      >
                        <polygon
                          points={hexPoints(cxPos, cyPos, radius)}
                          fill={getToneFill(tone)}
                          fillOpacity={isSelected ? 0.92 : 0.65}
                          stroke={isSelected ? 'var(--prism-text-primary)' : 'var(--prism-divider)'}
                          strokeWidth={isSelected ? 2.5 : 1}
                        />
                        <text
                          x={cxPos}
                          y={cyPos + 4}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          fill="var(--prism-text-primary)"
                        >
                          {val.toFixed(metric === 'error' ? 1 : 0)}%
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            );
          })}
        </div>
      )}

      {selectedHost ? (
        <div
          aria-live="polite"
          className="prism-well rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs border"
          style={STYLE_BORDER_DIVIDER}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={
                getMetricTone(metric, getMetricValue(selectedHost, metric)) === 'critical'
                  ? STYLE_BG_ERROR
                  : getMetricTone(metric, getMetricValue(selectedHost, metric)) === 'warning'
                    ? STYLE_BG_WARNING
                    : STYLE_BG_SUCCESS
              }
            />
            <span className="font-mono font-semibold" style={STYLE_TEXT_PRIMARY}>
              {selectedHost.hostname}
            </span>
            <span style={STYLE_TEXT_SECONDARY}>({selectedHost.cluster})</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono">
            <span style={STYLE_TEXT_SECONDARY}>CPU: <strong style={STYLE_TEXT_PRIMARY}>{selectedHost.cpuPct}%</strong></span>
            <span style={STYLE_TEXT_SECONDARY}>Mem: <strong style={STYLE_TEXT_PRIMARY}>{selectedHost.memoryPct}%</strong></span>
            <span style={STYLE_TEXT_SECONDARY}>
              Err:{' '}
              <strong
                style={
                  selectedHost.errorRatePct >= 3
                    ? STYLE_ERROR_MAIN
                    : selectedHost.errorRatePct >= 1
                      ? STYLE_WARNING_MAIN
                      : STYLE_SUCCESS_MAIN
                }
              >
                {selectedHost.errorRatePct.toFixed(1)}%
              </strong>
            </span>
            <span style={STYLE_TEXT_SECONDARY}>Containers: <strong style={STYLE_TEXT_PRIMARY}>{selectedHost.containers}</strong></span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export const HostContainerHexMap = /*#__PURE__*/ memoWithDisplayName(
  HostContainerHexMapInner,
  'HostContainerHexMap'
);
