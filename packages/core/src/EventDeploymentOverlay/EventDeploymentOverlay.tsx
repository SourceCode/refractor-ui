'use client';

import { useState } from 'react';
import { Eye, EyeOff, Rocket } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import {
  STYLE_BADGE_ERROR,
  STYLE_BADGE_INFO,
  STYLE_BADGE_PRIMARY,
  STYLE_BADGE_WARNING,
  STYLE_BORDER_DIVIDER,
  STYLE_PRIMARY_MAIN,
  STYLE_TEXT_PRIMARY,
  STYLE_TEXT_SECONDARY,
} from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type DeploymentEventKind = 'deploy' | 'config' | 'autoscale' | 'alert';

export interface DeploymentOverlayEvent {
  id: string;
  timestamp: string;
  kind: DeploymentEventKind;
  title: string;
  actor: string;
  summary: string;
}

type EventDeploymentOverlayBaseProps = Omit<BaseProps<HTMLDivElement>, 'onChange'>;

export interface EventDeploymentOverlayProps extends EventDeploymentOverlayBaseProps {
  /** Chronological feed of infrastructure and release events. */
  events?: ReadonlyArray<DeploymentOverlayEvent>;
  /** Initial chart marker projection toggle state. */
  defaultProjectMarkers?: boolean;
  /** Callback fired when marker projection toggle changes. */
  onToggleMarkers?: (projected: boolean) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('event-deployment-overlay');

const DEFAULT_EVENTS: ReadonlyArray<DeploymentOverlayEvent> = [
  { id: 'ev-1', timestamp: '19:40 UTC', kind: 'deploy', title: 'checkout-svc v4.18.2 deployed', actor: 'ci-bot', summary: 'Rolled out canary to 100% of us-east-1 pods' },
  { id: 'ev-2', timestamp: '19:34 UTC', kind: 'autoscale', title: 'HPA scaled payments-svc 6 -> 12 pods', actor: 'k8s-hpa', summary: 'CPU threshold 75% crossed during peak checkout' },
  { id: 'ev-3', timestamp: '19:22 UTC', kind: 'config', title: 'Feature flag stripe_retry_v2 enabled', actor: 'sre-oncall', summary: 'Increased retry backoff ceiling to 3000ms' },
  { id: 'ev-4', timestamp: '19:15 UTC', kind: 'alert', title: 'P99 Latency monitor triggered', actor: 'alertmanager', summary: 'Checkout API exceeded 400ms for 5m' },
];

function kindBadgeStyle(kind: DeploymentEventKind) {
  if (kind === 'alert') return STYLE_BADGE_ERROR;
  if (kind === 'config') return STYLE_BADGE_WARNING;
  if (kind === 'autoscale') return STYLE_BADGE_INFO;
  return STYLE_BADGE_PRIMARY;
}

function EventDeploymentOverlayInner({
  events = DEFAULT_EVENTS,
  defaultProjectMarkers = true,
  onToggleMarkers,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: EventDeploymentOverlayProps) {
  const override = useComponentOverride('EventDeploymentOverlay');
  const [projectMarkers, setProjectMarkers] = useState<boolean>(defaultProjectMarkers);

  const toggle = () => {
    const next = !projectMarkers;
    setProjectMarkers(next);
    onToggleMarkers?.(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('EventDeploymentOverlay', { projectMarkers }),
    baseClassName: cx(ROOT_CLASS, 'prism-slab rounded-2xl p-4 sm:p-5 flex flex-col gap-3'),
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} {...rest} {...merged}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Rocket className="w-4 h-4" style={STYLE_PRIMARY_MAIN} aria-hidden="true" />
          <h3 className="text-sm font-semibold" style={STYLE_TEXT_PRIMARY}>
            Event & Deployment Overlay
          </h3>
        </div>
        <button
          type="button"
          aria-pressed={projectMarkers}
          onClick={toggle}
          className="prism-chip px-2.5 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          style={projectMarkers ? STYLE_PRIMARY_MAIN : STYLE_TEXT_SECONDARY}
        >
          {projectMarkers ? (
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{projectMarkers ? 'Project Markers ON' : 'Project Markers OFF'}</span>
        </button>
      </div>

      <ol className="flex flex-col gap-2">
        {events.map((ev) => (
          <li
            key={ev.id}
            className="prism-well rounded-xl p-3 flex flex-col gap-1 border"
            style={STYLE_BORDER_DIVIDER}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase" style={kindBadgeStyle(ev.kind)}>
                  {ev.kind}
                </span>
                <span className="font-semibold" style={STYLE_TEXT_PRIMARY}>
                  {ev.title}
                </span>
              </div>
              <span className="font-mono text-[11px]" style={STYLE_TEXT_SECONDARY}>
                {ev.timestamp} · {ev.actor}
              </span>
            </div>
            <p className="text-xs" style={STYLE_TEXT_SECONDARY}>
              {ev.summary}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const EventDeploymentOverlay = /*#__PURE__*/ memoWithDisplayName(
  EventDeploymentOverlayInner,
  'EventDeploymentOverlay'
);
