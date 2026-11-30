'use client';

import { useCallback, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Spline } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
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

export type ConnectorRouteStyle = 'straight' | 'curved' | 'elbow';
export type AnchorSide = 'top' | 'right' | 'bottom' | 'left';

export interface SmartConnectorAnchorsProps extends BaseProps<HTMLDivElement> {
  /** Controlled connector routing style (`straight`, `curved`, `elbow`). */
  routeStyle?: ConnectorRouteStyle;
  /** Initial uncontrolled routing style (defaults to `'curved'`). */
  defaultRouteStyle?: ConnectorRouteStyle;
  /** Fired when routing style changes. */
  onRouteStyleChange?: (style: ConnectorRouteStyle) => void;
  /** Controlled midpoint label text. */
  label?: string;
  /** Initial uncontrolled midpoint label. */
  defaultLabel?: string;
  /** Fired when midpoint label updates. */
  onLabelChange?: (label: string) => void;
  /** Source node title. */
  sourceLabel?: string;
  /** Target node title. */
  targetLabel?: string;
  /** Fired when an anchor dot is clicked. */
  onAnchorClick?: (node: 'source' | 'target', side: AnchorSide) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('smart-connector-anchors');

const ROUTE_STYLES: ReadonlyArray<{ id: ConnectorRouteStyle; label: string }> = [
  { id: 'straight', label: 'Straight' },
  { id: 'curved', label: 'Curved' },
  { id: 'elbow', label: 'Elbow' },
];

const ANCHOR_SIDES: ReadonlyArray<AnchorSide> = ['top', 'right', 'bottom', 'left'];

function buildPath(style: ConnectorRouteStyle): string {
  switch (style) {
    case 'straight':
      return 'M 96 64 L 224 64';
    case 'elbow':
      return 'M 96 64 L 160 64 L 160 44 L 224 44';
    case 'curved':
    default:
      return 'M 96 64 C 140 24, 180 104, 224 64';
  }
}

function SmartConnectorAnchorsInner({
  routeStyle,
  defaultRouteStyle = 'curved',
  onRouteStyleChange,
  label,
  defaultLabel = 'Triggers API',
  onLabelChange,
  sourceLabel = 'Checkout Form',
  targetLabel = 'Payment Service',
  onAnchorClick,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SmartConnectorAnchorsProps) {
  const override = useComponentOverride('SmartConnectorAnchors');
  const [activeRoute, setActiveRoute] = useControllableState<ConnectorRouteStyle>({
    value: routeStyle,
    defaultValue: defaultRouteStyle,
    onChange: onRouteStyleChange,
  });
  const [midpointLabel, setMidpointLabel] = useControllableState<string>({
    value: label,
    defaultValue: defaultLabel,
    onChange: onLabelChange,
  });
  const [selectedAnchor, setSelectedAnchor] = useState<string>('source:right');
  const [editingLabel, setEditingLabel] = useState(false);

  const handleLabelKeyDown = useCallback((e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' || e.key === 'Escape') {
      setEditingLabel(false);
    }
  }, []);

  const merged = mergeProps({
    themeTarget: themeProps('SmartConnectorAnchors', {
      route: activeRoute,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 flex flex-col gap-3 w-full max-w-lg min-w-0 select-none`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Smart connector and anchors" {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
          <Spline aria-hidden="true" className="w-3.5 h-3.5" style={STYLE_PRIMARY_MAIN} />
          Smart Connector
        </span>

        <div className="inline-flex items-center gap-1" role="radiogroup" aria-label="Connector route style">
          {ROUTE_STYLES.map((opt) => {
            const active = activeRoute === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setActiveRoute(opt.id)}
                className={cx(
                  'prism-focus-ring h-6 px-2 rounded-md text-[11px] font-medium border cursor-pointer',
                  active ? 'prism-btn-primary' : 'prism-well'
                )}
                style={active ? undefined : STYLE_BORDER_DIVIDER}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="prism-well relative rounded-xl p-3 border overflow-hidden" style={STYLE_BORDER_DIVIDER}>
        <svg
          viewBox="0 0 320 128"
          className="w-full h-32 prism-contain-box"
          role="img"
          aria-label={`${activeRoute} connector from ${sourceLabel} to ${targetLabel}`}
        >
          <path
            d={buildPath(activeRoute)}
            fill="none"
            stroke="var(--prism-primary-main)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon
            points={activeRoute === 'elbow' ? '224,44 216,39 216,49' : '224,64 216,59 216,69'}
            fill="var(--prism-primary-main)"
          />
        </svg>

        {/* Source & Target Node overlays with 4 attachment dots each */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-4">
          {(['source', 'target'] as const).map((nodeKey) => {
            const title = nodeKey === 'source' ? sourceLabel : targetLabel;
            return (
              <div
                key={nodeKey}
                className="pointer-events-auto prism-slab relative rounded-lg px-2.5 py-2 border text-[11px] font-semibold w-24 text-center"
                style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
              >
                <span className="block truncate">{title}</span>
                {ANCHOR_SIDES.map((side) => {
                  const posClass =
                    side === 'top'
                      ? '-top-1.5 left-1/2 -translate-x-1/2'
                      : side === 'bottom'
                        ? '-bottom-1.5 left-1/2 -translate-x-1/2'
                        : side === 'left'
                          ? 'top-1/2 -left-1.5 -translate-y-1/2'
                          : 'top-1/2 -right-1.5 -translate-y-1/2';
                  const anchorKey = `${nodeKey}:${side}`;
                  const isSelected = selectedAnchor === anchorKey;
                  return (
                    <button
                      key={anchorKey}
                      type="button"
                      aria-label={`${title} ${side} anchor`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedAnchor(anchorKey);
                        onAnchorClick?.(nodeKey, side);
                      }}
                      className={cx(
                        'prism-focus-ring absolute w-3 h-3 rounded-full border cursor-pointer',
                        posClass
                      )}
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--prism-primary-main)'
                          : 'var(--prism-bg-start)',
                        borderColor: 'var(--prism-primary-main)',
                      }}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Editable midpoint label */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {editingLabel ? (
            <input
              type="text"
              aria-label="Connector midpoint label"
              value={midpointLabel}
              onChange={(e) => setMidpointLabel(e.target.value)}
              onKeyDown={handleLabelKeyDown}
              onBlur={() => setEditingLabel(false)}
              autoFocus
              className="prism-focus-ring prism-slab px-2 py-0.5 rounded-full text-[10px] font-semibold text-center border w-28"
              style={{ borderColor: 'var(--prism-primary-main)', ...STYLE_TEXT_PRIMARY }}
            />
          ) : (
            <button
              type="button"
              aria-label="Edit connector label"
              onClick={() => setEditingLabel(true)}
              className="prism-focus-ring prism-slab px-2.5 py-0.5 rounded-full text-[10px] font-semibold border cursor-pointer"
              style={{ ...STYLE_BORDER_DIVIDER, ...STYLE_TEXT_PRIMARY }}
            >
              {midpointLabel || 'Add label'}
            </button>
          )}
        </div>
      </div>

      <div className="text-[10px] font-mono" style={STYLE_TEXT_SECONDARY}>
        Active anchor: {selectedAnchor}
      </div>
    </div>
  );
}

export const SmartConnectorAnchors = /*#__PURE__*/ memoWithDisplayName(
  SmartConnectorAnchorsInner,
  'SmartConnectorAnchors'
);
