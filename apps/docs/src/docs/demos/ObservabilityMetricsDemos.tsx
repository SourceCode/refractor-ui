import {
  GlobalTimeframePicker,
  HostContainerHexMap,
  MetricTagQueryBuilder,
  PeriodChangeWidget,
  QueryThresholdKpiTile,
  RankedBreakdownList,
  TemplateVariableBar,
} from '@refractor-ui/core';
import { pushToast, useAppDispatch } from '../../system/store';

export interface ObservabilityMetricsDemosProps {
  componentId: string;
}

export function ObservabilityMetricsDemos({ componentId }: ObservabilityMetricsDemosProps) {
  const dispatch = useAppDispatch();

  switch (componentId) {
    case 'host-container-hex-map':
      return (
        <div className="w-full max-w-3xl">
          <HostContainerHexMap
            onSelectHost={(host) =>
              dispatch(
                pushToast({
                  title: `${host.hostname} (${host.cluster}) · CPU ${host.cpuPct}%`,
                  tone: host.cpuPct >= 85 ? 'critical' : host.cpuPct >= 65 ? 'amber' : 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'global-timeframe-picker':
      return (
        <div className="w-full max-w-2xl">
          <GlobalTimeframePicker
            onChange={(sel) =>
              dispatch(
                pushToast({
                  title: `Window: ${sel.preset} · Live Tail ${sel.liveTail ? 'ON' : 'OFF'}`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'template-variable-bar':
      return (
        <div className="w-full max-w-2xl">
          <TemplateVariableBar
            onChange={(vals) =>
              dispatch(
                pushToast({
                  title: `Scope updated: env=${vals.env ?? '*'}, region=${vals.region ?? '*'}`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'query-threshold-kpi-tile':
      return (
        <div className="w-full max-w-md">
          <QueryThresholdKpiTile
            label="Checkout API P99 Latency"
            value={248}
            unit="ms"
            warningThreshold={200}
            criticalThreshold={400}
          />
        </div>
      );

    case 'ranked-breakdown-list':
      return (
        <div className="w-full max-w-2xl">
          <RankedBreakdownList
            onSelectItem={(item) =>
              dispatch(
                pushToast({
                  title: `${item.label}: ${item.value} ms`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'period-change-widget':
      return (
        <div className="w-full max-w-2xl">
          <PeriodChangeWidget />
        </div>
      );

    case 'metric-tag-query-builder':
      return (
        <div className="w-full max-w-2xl">
          <MetricTagQueryBuilder
            onChange={(q) =>
              dispatch(
                pushToast({
                  title: `Query: ${q.expression}`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    default:
      return null;
  }
}
