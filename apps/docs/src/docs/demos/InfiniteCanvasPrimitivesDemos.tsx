import {
  ArtboardFrameContainer,
  CanvasGridSnapPopover,
  CanvasMinimapNavigator,
  CanvasZoomFitHud,
  DeepLinkFocusHalo,
  FloatingCreationDock,
  FrameOutlineDrawer,
  FreehandSmartDrawBar,
  MindMapBranchNode,
  SelectPanModeSwitcher,
  SmartConnectorAnchors,
  SpatialCardEmbed,
  StickyNoteBulkCreator,
} from '@refractor-ui/core';
import { pushToast, useAppDispatch } from '../../system/store';

export interface InfiniteCanvasPrimitivesDemosProps {
  componentId: string;
}

export function InfiniteCanvasPrimitivesDemos({ componentId }: InfiniteCanvasPrimitivesDemosProps) {
  const dispatch = useAppDispatch();

  switch (componentId) {
    case 'canvas-minimap-navigator':
      return (
        <div className="w-full max-w-sm">
          <CanvasMinimapNavigator
            onViewportChange={(vp) =>
              dispatch(
                pushToast({
                  title: `Panned camera to (${vp.x}%, ${vp.y}%)`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'canvas-zoom-fit-hud':
      return (
        <div className="w-full flex justify-center">
          <CanvasZoomFitHud
            onFitAll={() => dispatch(pushToast({ title: 'Fitted entire board to viewport', tone: 'emerald' }))}
            onZoomToSelection={() => dispatch(pushToast({ title: 'Zoomed to active selection', tone: 'info' }))}
          />
        </div>
      );

    case 'select-pan-mode-switcher':
      return (
        <div className="w-full flex justify-center">
          <SelectPanModeSwitcher
            onModeChange={(mode) =>
              dispatch(pushToast({ title: `Switched canvas mode to ${mode.toUpperCase()}`, tone: 'info' }))
            }
          />
        </div>
      );

    case 'frame-outline-drawer':
      return (
        <div className="w-full max-w-sm">
          <FrameOutlineDrawer
            onJumpToFrame={(frame) =>
              dispatch(pushToast({ title: `Camera jumped to ${frame.title}`, tone: 'emerald' }))
            }
          />
        </div>
      );

    case 'canvas-grid-snap-popover':
      return (
        <div className="w-full max-w-xs">
          <CanvasGridSnapPopover
            onConfigChange={(cfg) =>
              dispatch(
                pushToast({
                  title: `Grid: ${cfg.gridStyle}`,
                  description: `Snap: ${cfg.snapToGrid ? 'On' : 'Off'} · Guides: ${cfg.alignmentGuides ? 'On' : 'Off'}`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'deep-link-focus-halo':
      return (
        <div className="w-full max-w-md">
          <DeepLinkFocusHalo
            targetLabel="Frame #3 — Checkout Flow"
            coordinateLabel="x: 1420, y: 680"
          />
        </div>
      );

    case 'floating-creation-dock':
      return (
        <div className="w-full flex justify-center">
          <FloatingCreationDock
            orientation="horizontal"
            onToolSelect={(tool) =>
              dispatch(pushToast({ title: `Selected tool: ${tool}`, tone: 'info' }))
            }
          />
        </div>
      );

    case 'sticky-note-bulk-creator':
      return (
        <div className="w-full max-w-sm">
          <StickyNoteBulkCreator
            onBulkCreate={(notes) =>
              dispatch(
                pushToast({
                  title: `Created ${notes.length} sticky notes`,
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'smart-connector-anchors':
      return (
        <div className="w-full max-w-lg">
          <SmartConnectorAnchors
            onRouteStyleChange={(route) =>
              dispatch(pushToast({ title: `Connector route: ${route}`, tone: 'info' }))
            }
          />
        </div>
      );

    case 'artboard-frame-container':
      return (
        <div className="w-full max-w-xl">
          <ArtboardFrameContainer
            onPresentSlide={() =>
              dispatch(pushToast({ title: 'Launched slide presentation mode', tone: 'emerald' }))
            }
            onExportFrame={(preset) =>
              dispatch(pushToast({ title: `Exported ${preset} frame`, tone: 'info' }))
            }
          />
        </div>
      );

    case 'freehand-smart-draw-bar':
      return (
        <div className="w-full flex justify-center">
          <FreehandSmartDrawBar
            onConfigChange={(cfg) =>
              dispatch(
                pushToast({
                  title: `Draw tool: ${cfg.tool} (${cfg.strokeWidth}px)`,
                  tone: 'info',
                })
              )
            }
          />
        </div>
      );

    case 'mind-map-branch-node':
      return (
        <div className="w-full max-w-2xl">
          <MindMapBranchNode
            onTreeChange={(root) =>
              dispatch(
                pushToast({
                  title: `Updated mind map (${root.children.length} top branches)`,
                  tone: 'emerald',
                })
              )
            }
          />
        </div>
      );

    case 'spatial-card-embed':
      return (
        <div className="w-full max-w-xl">
          <SpatialCardEmbed
            onSidePeekChange={(open) =>
              dispatch(
                pushToast({
                  title: open ? 'Opened side-peek inspector' : 'Collapsed side-peek inspector',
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
