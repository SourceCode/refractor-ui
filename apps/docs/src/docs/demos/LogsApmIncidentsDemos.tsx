import {
  CollapsibleWidgetGroup,
  ContinuousProfilerView,
  ErrorTrackingGrouper,
  EventDeploymentOverlay,
  FacetTagSidebar,
  HeartbeatCheckTile,
  IncidentResponderRail,
  InvestigationNotebook,
  LogContextDrawer,
  LogExplorerLiveTail,
  LogPatternClusterer,
  MonitorStatusMatrix,
  ServiceDependencyMap,
  ServiceRedMetricsCard,
  SloErrorBudgetTracker,
  SynchronizedCrosshairBar,
  SyntheticStepViewer,
  TraceWaterfallInspector,
} from '@refractor-ui/core';
import { pushToast, useAppDispatch } from '../../system/store';

export interface LogsApmIncidentsDemosProps {
  componentId: string;
}

export function LogsApmIncidentsDemos({ componentId }: LogsApmIncidentsDemosProps) {
  const dispatch = useAppDispatch();

  switch (componentId) {
    case 'log-explorer-live-tail':
      return (
        <div className="w-full max-w-4xl">
          <LogExplorerLiveTail
            onSelectLog={(row) =>
              dispatch(
                pushToast({
                  title: `[${row.severity.toUpperCase()}] ${row.service}: ${row.message}`,
                  tone: row.severity === 'error' ? 'critical' : 'info',
                })
              )
            }
          />
        </div>
      );

    case 'log-pattern-clusterer':
      return (
        <div className="w-full max-w-3xl">
          <LogPatternClusterer
            onSelectCluster={(c) =>
              dispatch(
                pushToast({
                  title: `${c.service}: ${c.count.toLocaleString()} hits`,
                  tone: c.severity === 'error' ? 'critical' : 'info',
                })
              )
            }
          />
        </div>
      );

    case 'event-deployment-overlay':
      return (
        <div className="w-full max-w-3xl">
          <EventDeploymentOverlay
            onToggleMarkers={(projected) =>
              dispatch(
                pushToast({
                  title: `Chart event markers ${projected ? 'enabled' : 'hidden'}`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'log-context-drawer':
      return (
        <div className="w-full max-w-3xl">
          <LogContextDrawer />
        </div>
      );

    case 'facet-tag-sidebar':
      return (
        <div className="w-full max-w-xs">
          <FacetTagSidebar />
        </div>
      );

    case 'service-red-metrics-card':
      return (
        <div className="w-full max-w-3xl">
          <ServiceRedMetricsCard />
        </div>
      );

    case 'trace-waterfall-inspector':
      return (
        <div className="w-full max-w-4xl">
          <TraceWaterfallInspector
            onSelectSpan={(span) =>
              dispatch(
                pushToast({
                  title: `${span.service} · ${span.operation} (${span.durationMs}ms)`,
                  tone: span.status === 'error' ? 'critical' : 'info',
                })
              )
            }
          />
        </div>
      );

    case 'continuous-profiler-view':
      return (
        <div className="w-full max-w-3xl">
          <ContinuousProfilerView />
        </div>
      );

    case 'error-tracking-grouper':
      return (
        <div className="w-full max-w-3xl">
          <ErrorTrackingGrouper
            onSelectGroup={(grp) =>
              dispatch(
                pushToast({
                  title: `${grp.exceptionType} (${grp.affectedUsers} users)`,
                  tone: grp.severity === 'critical' ? 'critical' : 'amber',
                })
              )
            }
          />
        </div>
      );

    case 'service-dependency-map':
      return (
        <div className="w-full max-w-3xl">
          <ServiceDependencyMap
            onSelectNode={(node) =>
              dispatch(
                pushToast({
                  title: `${node.name} · ${node.health.toUpperCase()} (${node.rps} rps)`,
                  tone: node.health === 'critical' ? 'critical' : node.health === 'degraded' ? 'amber' : 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'slo-error-budget-tracker':
      return (
        <div className="w-full max-w-3xl">
          <SloErrorBudgetTracker />
        </div>
      );

    case 'monitor-status-matrix':
      return (
        <div className="w-full max-w-3xl">
          <MonitorStatusMatrix
            onToggleMute={(id, muted) =>
              dispatch(
                pushToast({
                  title: `Monitor ${id} ${muted ? 'muted' : 'unmuted'}`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'heartbeat-check-tile':
      return (
        <div className="w-full max-w-2xl">
          <HeartbeatCheckTile />
        </div>
      );

    case 'synthetic-step-viewer':
      return (
        <div className="w-full max-w-3xl">
          <SyntheticStepViewer />
        </div>
      );

    case 'incident-responder-rail':
      return (
        <div className="w-full max-w-3xl">
          <IncidentResponderRail />
        </div>
      );

    case 'investigation-notebook':
      return (
        <div className="w-full max-w-3xl">
          <InvestigationNotebook
            onAddCell={(cell) =>
              dispatch(
                pushToast({
                  title: `Added ${cell.kind} cell`,
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'synchronized-crosshair-bar':
      return (
        <div className="w-full max-w-2xl">
          <SynchronizedCrosshairBar />
        </div>
      );

    case 'collapsible-widget-group':
      return (
        <div className="w-full max-w-3xl">
          <CollapsibleWidgetGroup />
        </div>
      );

    default:
      return null;
  }
}
