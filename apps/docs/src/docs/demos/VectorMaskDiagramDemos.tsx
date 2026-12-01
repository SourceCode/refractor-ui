import {
  ConditionalFormattingRuleBuilder,
  DataLinkingFieldsInspector,
  FreeTransformWarpGridBar,
  HotspotStateLayerManager,
  LayerStylesFxStack,
  LineRoutingJumpStyleBar,
  PathfinderShapeBooleanBar,
  SelectionModeBooleanBar,
  SelectMaskEdgeRefinement,
  ShapeLibraryStencilManager,
  StrokeDashEndpointConfigurator,
  SwimlanePoolConfigurator,
  VectorPathAnchorBar,
} from '@refractor-ui/core';
import { pushToast, useAppDispatch } from '../../system/store';

export interface VectorMaskDiagramDemosProps {
  componentId: string;
}

export function VectorMaskDiagramDemos({ componentId }: VectorMaskDiagramDemosProps) {
  const dispatch = useAppDispatch();

  switch (componentId) {
    case 'selection-mode-boolean-bar':
      return (
        <div className="w-full max-w-3xl">
          <SelectionModeBooleanBar />
        </div>
      );
    case 'select-mask-edge-refinement':
      return (
        <div className="w-full max-w-2xl">
          <SelectMaskEdgeRefinement />
        </div>
      );
    case 'vector-path-anchor-bar':
      return (
        <div className="w-full max-w-3xl">
          <VectorPathAnchorBar
            onAnchorTypeChange={(anchorType) =>
              dispatch(pushToast({ title: `Anchor mode: ${anchorType}`, tone: 'info' }))
            }
          />
        </div>
      );
    case 'pathfinder-shape-boolean-bar':
      return (
        <div className="w-full max-w-3xl">
          <PathfinderShapeBooleanBar
            onOperation={(op) =>
              dispatch(pushToast({ title: `Applied pathfinder: ${op}`, tone: 'emerald' }))
            }
          />
        </div>
      );
    case 'stroke-dash-endpoint-configurator':
      return (
        <div className="w-full max-w-2xl">
          <StrokeDashEndpointConfigurator />
        </div>
      );
    case 'free-transform-warp-grid-bar':
      return (
        <div className="w-full max-w-4xl">
          <FreeTransformWarpGridBar />
        </div>
      );
    case 'layer-styles-fx-stack':
      return (
        <div className="w-full max-w-2xl">
          <LayerStylesFxStack />
        </div>
      );
    case 'shape-library-stencil-manager':
      return (
        <div className="w-full max-w-2xl">
          <ShapeLibraryStencilManager
            onInsertStencil={(shape) =>
              dispatch(pushToast({ title: `Inserted stencil: ${shape.label}`, tone: 'emerald' }))
            }
          />
        </div>
      );
    case 'swimlane-pool-configurator':
      return (
        <div className="w-full max-w-2xl">
          <SwimlanePoolConfigurator />
        </div>
      );
    case 'conditional-formatting-rule-builder':
      return (
        <div className="w-full max-w-3xl">
          <ConditionalFormattingRuleBuilder />
        </div>
      );
    case 'data-linking-fields-inspector':
      return (
        <div className="w-full max-w-2xl">
          <DataLinkingFieldsInspector />
        </div>
      );
    case 'line-routing-jump-style-bar':
      return (
        <div className="w-full max-w-3xl">
          <LineRoutingJumpStyleBar />
        </div>
      );
    case 'hotspot-state-layer-manager':
      return (
        <div className="w-full max-w-2xl">
          <HotspotStateLayerManager
            onTriggerHotspot={(hotspot) =>
              dispatch(pushToast({ title: `Triggered hotspot: ${hotspot.shapeLabel}`, tone: 'info' }))
            }
          />
        </div>
      );
    default:
      return null;
  }
}
