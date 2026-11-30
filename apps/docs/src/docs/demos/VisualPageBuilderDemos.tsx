import { useState } from 'react';
import {
  BlockPickerPopover,
  BoxModelSpacingEditor,
  BreakpointViewportSwitcher,
  DynamicCollectionBinder,
  FloatingBlockToolbar,
  FluidGridSnapCanvas,
  ImageFocalPointPicker,
  InsertionDropIndicator,
  SectionBlockOutlineTree,
  SectionTemplateCatalog,
  SectionWrapperActionBar,
  SitePageTreeManager,
  SyncedSectionManager,
  type BlockSizingMode,
  type BlockTextAlign,
  type BoxModelSpacing,
  type FluidGridColumns,
  type FocalPoint,
  type SectionHeightPreset,
  type ViewportBreakpoint,
} from '@refractor-ui/core';

export interface VisualPageBuilderDemosProps {
  componentId: string;
}

export function VisualPageBuilderDemos({ componentId }: VisualPageBuilderDemosProps) {
  const [columns, setColumns] = useState<FluidGridColumns>(12);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [sectionHeight, setSectionHeight] = useState<SectionHeightPreset>('M');
  const [align, setAlign] = useState<BlockTextAlign>('left');
  const [sizing, setSizing] = useState<BlockSizingMode>('fit');
  const [spacing, setSpacing] = useState<BoxModelSpacing>({
    margin: { top: 16, right: 16, bottom: 16, left: 16 },
    padding: { top: 24, right: 24, bottom: 24, left: 24 },
  });
  const [focalPoint, setFocalPoint] = useState<FocalPoint>({ x: 50, y: 42 });
  const [viewport, setViewport] = useState<ViewportBreakpoint>('desktop');
  const [widthPx, setWidthPx] = useState<number>(1440);
  const [mobileOverride, setMobileOverride] = useState<boolean>(false);
  const [boundField, setBoundField] = useState<string | null>('product.title');
  const [lastAction, setLastAction] = useState<string>('Ready');

  if (componentId === 'fluid-grid-snap-canvas') {
    return (
      <FluidGridSnapCanvas
        columns={columns}
        onColumnsChange={setColumns}
        showGrid={showGrid}
        onShowGridChange={setShowGrid}
      />
    );
  }

  if (componentId === 'section-wrapper-action-bar') {
    return (
      <SectionWrapperActionBar
        sectionTitle="Hero Showcase Band"
        sectionHeight={sectionHeight}
        onSectionHeightChange={setSectionHeight}
        onDuplicate={() => setLastAction('Duplicated section')}
        onSaveReusable={() => setLastAction('Saved as reusable')}
        onOpenSettings={() => setLastAction('Opened settings')}
      >
        <span className="text-xs opacity-75">{lastAction}</span>
      </SectionWrapperActionBar>
    );
  }

  if (componentId === 'insertion-drop-indicator') {
    return (
      <div className="flex flex-col gap-3 w-full">
        <InsertionDropIndicator
          orientation="horizontal"
          label="Drop section here"
          onInsert={() => setLastAction('Inserted section')}
        />
        <div className="flex items-center gap-3">
          <InsertionDropIndicator orientation="vertical" label="Column slot" />
          <span className="text-xs opacity-75">{lastAction}</span>
        </div>
      </div>
    );
  }

  if (componentId === 'floating-block-toolbar') {
    return (
      <FloatingBlockToolbar
        blockLabel="Hero Headline"
        align={align}
        onAlignChange={setAlign}
        sizing={sizing}
        onSizingChange={setSizing}
      />
    );
  }

  if (componentId === 'box-model-spacing-editor') {
    return <BoxModelSpacingEditor value={spacing} onChange={setSpacing} />;
  }

  if (componentId === 'image-focal-point-picker') {
    return <ImageFocalPointPicker value={focalPoint} onChange={setFocalPoint} />;
  }

  if (componentId === 'breakpoint-viewport-switcher') {
    return (
      <BreakpointViewportSwitcher
        viewport={viewport}
        widthPx={widthPx}
        onViewportChange={(nextVp, nextW) => {
          setViewport(nextVp);
          setWidthPx(nextW);
        }}
        onWidthChange={setWidthPx}
        mobileOverride={mobileOverride}
        onMobileOverrideChange={setMobileOverride}
      />
    );
  }

  if (componentId === 'section-block-outline-tree') {
    return <SectionBlockOutlineTree />;
  }

  if (componentId === 'section-template-catalog') {
    return (
      <SectionTemplateCatalog
        onSelectTemplate={(tpl) => setLastAction(`Inserted ${tpl.title}`)}
      />
    );
  }

  if (componentId === 'block-picker-popover') {
    return (
      <BlockPickerPopover
        onSelectBlock={(widget) => setLastAction(`Added ${widget.label}`)}
      />
    );
  }

  if (componentId === 'site-page-tree-manager') {
    return <SitePageTreeManager />;
  }

  if (componentId === 'dynamic-collection-binder') {
    return (
      <DynamicCollectionBinder
        boundFieldId={boundField}
        onChange={setBoundField}
      />
    );
  }

  return <SyncedSectionManager />;
}
