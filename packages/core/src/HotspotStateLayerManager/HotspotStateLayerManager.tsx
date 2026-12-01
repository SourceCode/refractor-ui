'use client';

import { useState } from 'react';
import { Eye, EyeOff, Layers, Play, Plus, X, Zap } from 'lucide-react';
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

export type HotspotActionType = 'show-layer' | 'hide-layer' | 'toggle-layer' | 'external-link';

export interface DiagramStateLayer {
  id: string;
  name: string;
  visible: boolean;
}

export interface ActionHotspotDef {
  id: string;
  shapeLabel: string;
  action: HotspotActionType;
  target: string;
}

export interface HotspotStateLayerManagerProps extends BaseProps<HTMLDivElement> {
  /** Initial diagram layers with visibility state. */
  defaultLayers?: ReadonlyArray<DiagramStateLayer>;
  /** Initial clickable action hotspots attached to diagram shapes. */
  defaultHotspots?: ReadonlyArray<ActionHotspotDef>;
  /** Fired whenever layer visibility changes (directly or via hotspot trigger). */
  onLayersChange?: (layers: ReadonlyArray<DiagramStateLayer>) => void;
  /** Fired whenever hotspots are added, edited, or removed. */
  onHotspotsChange?: (hotspots: ReadonlyArray<ActionHotspotDef>) => void;
  /** Fired when a hotspot's interactive test-trigger button is clicked. */
  onTriggerHotspot?: (hotspot: ActionHotspotDef) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('hotspot-state-layer-manager');

const DEFAULT_LAYERS: ReadonlyArray<DiagramStateLayer> = [
  { id: 'layer-base', name: 'Base Architecture', visible: true },
  { id: 'layer-alerts', name: 'Incident Overlay', visible: false },
  { id: 'layer-notes', name: 'Review Annotations', visible: true },
];

const DEFAULT_HOTSPOTS: ReadonlyArray<ActionHotspotDef> = [
  { id: 'hs-1', shapeLabel: 'API Gateway', action: 'toggle-layer', target: 'layer-alerts' },
  { id: 'hs-2', shapeLabel: 'Runbook Badge', action: 'external-link', target: 'https://docs.example.com/runbook' },
];

const ACTION_OPTIONS: ReadonlyArray<{ id: HotspotActionType; label: string }> = [
  { id: 'show-layer', label: 'Show Layer' },
  { id: 'hide-layer', label: 'Hide Layer' },
  { id: 'toggle-layer', label: 'Toggle Layer' },
  { id: 'external-link', label: 'External Link' },
];

function HotspotStateLayerManagerInner({
  defaultLayers = DEFAULT_LAYERS,
  defaultHotspots = DEFAULT_HOTSPOTS,
  onLayersChange,
  onHotspotsChange,
  onTriggerHotspot,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: HotspotStateLayerManagerProps) {
  const override = useComponentOverride('HotspotStateLayerManager');
  const [layers, setLayers] = useState<ReadonlyArray<DiagramStateLayer>>(() =>
    defaultLayers.map((l) => ({ ...l }))
  );
  const [hotspots, setHotspots] = useState<ReadonlyArray<ActionHotspotDef>>(() =>
    defaultHotspots.map((h) => ({ ...h }))
  );
  const [seq, setSeq] = useState<number>(3);
  const [lastTriggered, setLastTriggered] = useState<string | null>(null);

  const commitLayers = (next: ReadonlyArray<DiagramStateLayer>) => {
    setLayers(next);
    onLayersChange?.(next);
  };

  const commitHotspots = (next: ReadonlyArray<ActionHotspotDef>) => {
    setHotspots(next);
    onHotspotsChange?.(next);
  };

  const toggleLayer = (id: string) => {
    commitLayers(layers.map((layer) => (layer.id === id ? { ...layer, visible: !layer.visible } : layer)));
  };

  const addHotspot = () => {
    const firstLayerId = layers[0]?.id ?? 'layer-base';
    const created: ActionHotspotDef = {
      id: `hs-${seq}`,
      shapeLabel: `Shape ${hotspots.length + 1}`,
      action: 'show-layer',
      target: firstLayerId,
    };
    setSeq((n) => n + 1);
    commitHotspots([...hotspots, created]);
  };

  const removeHotspot = (id: string) => {
    commitHotspots(hotspots.filter((hs) => hs.id !== id));
  };

  const updateHotspot = (id: string, patch: Partial<ActionHotspotDef>) => {
    commitHotspots(hotspots.map((hs) => (hs.id === id ? { ...hs, ...patch } : hs)));
  };

  const triggerHotspot = (hs: ActionHotspotDef) => {
    if (hs.action === 'show-layer') {
      commitLayers(layers.map((l) => (l.id === hs.target ? { ...l, visible: true } : l)));
    } else if (hs.action === 'hide-layer') {
      commitLayers(layers.map((l) => (l.id === hs.target ? { ...l, visible: false } : l)));
    } else if (hs.action === 'toggle-layer') {
      commitLayers(layers.map((l) => (l.id === hs.target ? { ...l, visible: !l.visible } : l)));
    }
    setLastTriggered(`${hs.shapeLabel}: ${hs.action} -> ${hs.target}`);
    onTriggerHotspot?.(hs);
  };

  const merged = mergeProps({
    themeTarget: themeProps('HotspotStateLayerManager', {
      layerCount: layers.length,
      hotspotCount: hotspots.length,
    }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 flex flex-col gap-3 w-full max-w-md'),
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
          <Layers className="w-4 h-4 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider" style={STYLE_TEXT_PRIMARY}>
            Layers &amp; Hotspots
          </span>
        </div>
        <span className="text-[11px] font-mono" style={STYLE_TEXT_SECONDARY}>
          {layers.filter((l) => l.visible).length}/{layers.length} visible
        </span>
      </div>

      <div role="list" aria-label="Diagram state layers" className="flex flex-col gap-1.5">
        {layers.map((layer) => (
          <div
            key={layer.id}
            role="listitem"
            className="prism-chip rounded-xl px-2.5 py-1.5 border flex items-center justify-between gap-2"
            style={STYLE_BORDER_DIVIDER}
          >
            <span className="text-xs font-medium truncate" style={layer.visible ? STYLE_TEXT_PRIMARY : STYLE_TEXT_SECONDARY}>
              {layer.name}
            </span>
            <button
              type="button"
              aria-label={`${layer.visible ? 'Hide' : 'Show'} layer ${layer.name}`}
              aria-pressed={layer.visible}
              onClick={() => toggleLayer(layer.id)}
              className="w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
              style={layer.visible ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
            >
              {layer.visible ? (
                <Eye className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 pt-2 border-t" style={STYLE_BORDER_DIVIDER}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 block shrink-0 prism-contain-box" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={STYLE_TEXT_SECONDARY}>
              Action Hotspots
            </span>
          </div>
          <button
            type="button"
            onClick={addHotspot}
            className="prism-chip h-7 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
            style={STYLE_BORDER_DIVIDER}
          >
            <Plus className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
            <span>Add Hotspot</span>
          </button>
        </div>

        <div role="list" aria-label="Action hotspots" className="flex flex-col gap-2">
          {hotspots.map((hs, idx) => (
            <div
              key={hs.id}
              role="listitem"
              className="prism-chip rounded-xl p-2 border flex flex-col gap-1.5"
              style={STYLE_BORDER_DIVIDER}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold truncate" style={STYLE_TEXT_PRIMARY}>
                  {hs.shapeLabel}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={`Test hotspot ${hs.shapeLabel}`}
                    onClick={() => triggerHotspot(hs)}
                    className="h-6 px-2 rounded-md text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                    style={STYLE_BADGE_PRIMARY}
                  >
                    <Play className="w-3 h-3 block shrink-0 prism-contain-box" aria-hidden="true" />
                    <span>Test</span>
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove hotspot ${hs.shapeLabel}`}
                    onClick={() => removeHotspot(hs.id)}
                    className="w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                    style={STYLE_TEXT_SECONDARY}
                  >
                    <X className="w-3.5 h-3.5 block shrink-0 prism-contain-box" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <select
                  aria-label={`Hotspot ${idx + 1} action`}
                  value={hs.action}
                  onChange={(e) => updateHotspot(hs.id, { action: e.target.value as HotspotActionType })}
                  className="bg-transparent rounded-md px-1.5 py-1 border text-xs cursor-pointer focus-visible:outline-none"
                  style={STYLE_BORDER_DIVIDER}
                >
                  {ACTION_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                {hs.action === 'external-link' ? (
                  <input
                    type="text"
                    aria-label={`Hotspot ${idx + 1} target URL`}
                    value={hs.target}
                    onChange={(e) => updateHotspot(hs.id, { target: e.target.value })}
                    className="flex-1 min-w-0 bg-transparent rounded-md px-2 py-1 border font-mono text-xs focus-visible:outline-none"
                    style={STYLE_BORDER_DIVIDER}
                  />
                ) : (
                  <select
                    aria-label={`Hotspot ${idx + 1} target layer`}
                    value={hs.target}
                    onChange={(e) => updateHotspot(hs.id, { target: e.target.value })}
                    className="flex-1 min-w-0 bg-transparent rounded-md px-1.5 py-1 border text-xs cursor-pointer focus-visible:outline-none"
                    style={STYLE_BORDER_DIVIDER}
                  >
                    {layers.map((layer) => (
                      <option key={layer.id} value={layer.id}>
                        {layer.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {lastTriggered && (
        <div role="status" aria-live="polite" className="text-[11px] font-mono truncate" style={STYLE_TEXT_SECONDARY}>
          Triggered: {lastTriggered}
        </div>
      )}
    </div>
  );
}

export const HotspotStateLayerManager = /*#__PURE__*/ memoWithDisplayName(
  HotspotStateLayerManagerInner,
  'HotspotStateLayerManager'
);
