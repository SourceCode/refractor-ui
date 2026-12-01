import { AiAgentControlDemos } from './demos/AiAgentControlDemos';
import { AiContextMemoryDemos } from './demos/AiContextMemoryDemos';
import { AiConversationalDemos } from './demos/AiConversationalDemos';
import { AnimatedMediaToolingDemos } from './demos/AnimatedMediaToolingDemos';
import { AudioMixingDemos } from './demos/AudioMixingDemos';
import { ChartChromeDemos } from './demos/ChartChromeDemos';
import { CliTerminalDemos } from './demos/CliTerminalDemos';
import { CollaborationDemos } from './demos/CollaborationDemos';
import { CommerceBillingDemos } from './demos/CommerceBillingDemos';
import { ComparisonStorytellingDemos } from './demos/ComparisonStorytellingDemos';
import { ComplexButtonsDemos } from './demos/ComplexButtonsDemos';
import { ComplexControlsDemos } from './demos/ComplexControlsDemos';
import { CoreDemos } from './demos/CoreDemos';
import { CoreTrendChartsDemos } from './demos/CoreTrendChartsDemos';
import { CreativeToolbarsColorDemos } from './demos/CreativeToolbarsColorDemos';
import { DataVizDemos } from './demos/DataVizDemos';
import { DateTimeSchedulingDemos } from './demos/DateTimeSchedulingDemos';
import { Design3dShaderDemos } from './demos/Design3dShaderDemos';
import { DesktopOsWindowingDemos } from './demos/DesktopOsWindowingDemos';
import { DesktopSurfacesDialogsDemos } from './demos/DesktopSurfacesDialogsDemos';
import { DocumentKnowledgeDemos } from './demos/DocumentKnowledgeDemos';
import { DragDropDemos } from './demos/DragDropDemos';
import { EnterpriseOpsApiDemos } from './demos/EnterpriseOpsApiDemos';
import { FileExplorerNavigationDemos } from './demos/FileExplorerNavigationDemos';
import { FileManagementOperationsDemos } from './demos/FileManagementOperationsDemos';
import { FinancialMarketChartsDemos } from './demos/FinancialMarketChartsDemos';
import { FoundationalMicroUtilitiesDemos } from './demos/FoundationalMicroUtilitiesDemos';
import { FrameAnimationAutomationDemos } from './demos/FrameAnimationAutomationDemos';
import { GeospatialChartsDemos } from './demos/GeospatialChartsDemos';
import { GradientAiGlowFxDemos } from './demos/GradientAiGlowFxDemos';
import { HardwareHudsOverlaysDemos } from './demos/HardwareHudsOverlaysDemos';
import { HardwareIotTactileDemos } from './demos/HardwareIotTactileDemos';
import { IdeBuildDebuggingDemos } from './demos/IdeBuildDebuggingDemos';
import { InfiniteCanvasPrimitivesDemos } from './demos/InfiniteCanvasPrimitivesDemos';
import { KpiTelemetryChartsDemos } from './demos/KpiTelemetryChartsDemos';
import { LayoutDemos } from './demos/LayoutDemos';
import { LoadersSkeletonsTransitionsDemos } from './demos/LoadersSkeletonsTransitionsDemos';
import { LogsApmIncidentsDemos } from './demos/LogsApmIncidentsDemos';
import { MediaSpatialDemos } from './demos/MediaSpatialDemos';
import { MenusLaunchersDemos } from './demos/MenusLaunchersDemos';
import { MobileUtilitiesDemos } from './demos/MobileUtilitiesDemos';
import { MotionGesturesScrollDemos } from './demos/MotionGesturesScrollDemos';
import { MultiAgentDemos } from './demos/MultiAgentDemos';
import { NumberCurrencyDemos } from './demos/NumberCurrencyDemos';
import { ObservabilityMetricsDemos } from './demos/ObservabilityMetricsDemos';
import { ObservabilityWidgetsDemos } from './demos/ObservabilityWidgetsDemos';
import { OpticalMaterialA11yDxDemos } from './demos/OpticalMaterialA11yDxDemos';
import { PartToWholeChartsDemos } from './demos/PartToWholeChartsDemos';
import { PhotoColorGradingDemos } from './demos/PhotoColorGradingDemos';
import { PropertyInspectorsEditorsDemos } from './demos/PropertyInspectorsEditorsDemos';
import { PropertySheetsDialogsDemos } from './demos/PropertySheetsDialogsDemos';
import { RelationalFlowChartsDemos } from './demos/RelationalFlowChartsDemos';
import { RichInputDemos } from './demos/RichInputDemos';
import { ScientificChartsDemos } from './demos/ScientificChartsDemos';
import { SearchDemos } from './demos/SearchDemos';
import { SecurityAuthDemos } from './demos/SecurityAuthDemos';
import { ShaderOpticalFxDemos } from './demos/ShaderOpticalFxDemos';
import { SiteStylesPublishingSeoDemos } from './demos/SiteStylesPublishingSeoDemos';
import { SpatialMultiplayerFacilitationDemos } from './demos/SpatialMultiplayerFacilitationDemos';
import { StatisticalChartsDemos } from './demos/StatisticalChartsDemos';
import { SystemTrayControlCenterDemos } from './demos/SystemTrayControlCenterDemos';
import { TimelineSequencingDemos } from './demos/TimelineSequencingDemos';
import { TransportPlaybackDemos } from './demos/TransportPlaybackDemos';
import { VectorMaskDiagramDemos } from './demos/VectorMaskDiagramDemos';
import { ViewportExportDemos } from './demos/ViewportExportDemos';
import { VisualFormDesignersDemos } from './demos/VisualFormDesignersDemos';
import { VisualPageBuilderDemos } from './demos/VisualPageBuilderDemos';
import { WindowAnatomyControlsDemos } from './demos/WindowAnatomyControlsDemos';
import { WindowManagementTilingDemos } from './demos/WindowManagementTilingDemos';

export interface ComponentLiveDemoProps {
  componentId: string;
}

const LAYOUT_IDS = new Set([
  'window-splitter',
  'dockable-panel',
  'master-detail-view',
  'virtualized-list',
  'masonry-grid',
  'sticky-action-bar',
]);

const DATAVIZ_IDS = new Set([
  'advanced-data-grid',
  'pivot-table',
  'kanban-board',
  'gantt-chart',
  'diff-viewer',
  'kpi-metric-card',
]);

const SEARCH_IDS = new Set([
  'faceted-filter-bar',
  'visual-query-builder',
  'multi-select-combobox',
  'global-search-modal',
]);

const RICH_INPUT_IDS = new Set([
  'rich-text-editor',
  'code-editor',
  'color-picker',
  'inline-editable-field',
  'image-cropper',
  'signature-pad',
]);

const DRAG_DROP_IDS = new Set([
  'transfer-list',
  'sortable-list',
  'node-graph-canvas',
]);

const COLLABORATION_IDS = new Set([
  'notification-center',
  'comment-thread',
  'live-presence-indicator',
  'product-tour',
]);

const AI_CONVERSATIONAL_IDS = new Set([
  'chat-message-stream',
  'prompt-composer',
  'thinking-accordion',
  'citation-chip',
  'response-action-bar',
  'split-artifact-canvas',
]);

const MEDIA_SPATIAL_IDS = new Set([
  'custom-video-player',
  'audio-waveform-player',
  'media-lightbox',
  'before-after-slider',
  'interactive-map-viewer',
  'product-360-viewer',
]);

const SECURITY_AUTH_IDS = new Set([
  'otp-code-input',
  'password-strength-meter',
  'secret-key-field',
  'role-permissions-matrix',
  'active-sessions-list',
]);

const COMMERCE_BILLING_IDS = new Set([
  'pricing-tier-matrix',
  'product-variant-selector',
  'shopping-cart-drawer',
  'payment-card-input',
  'promo-coupon-input',
]);

const MOBILE_UTILITIES_IDS = new Set([
  'bottom-navigation-bar',
  'swipeable-action-row',
  'pull-to-refresh',
  'keycap-badge',
  'cookie-consent-banner',
]);

const CLI_TERMINAL_IDS = new Set([
  'terminal-emulator',
  'command-input-bar',
  'live-log-streamer',
  'copyable-command-block',
  'process-status-pill',
  'structured-output-viewer',
  'terminal-multiplexer',
]);

const AI_AGENT_CONTROL_IDS = new Set([
  'agent-plan-list',
  'tool-call-card',
  'approval-gate-card',
  'agent-control-bar',
  'checkpoint-rollback-strip',
  'inline-diff-reviewer',
  'recovery-routing-card',
]);

const AI_CONTEXT_MEMORY_IDS = new Set([
  'context-token-meter',
  'attached-context-bar',
  'model-parameter-switcher',
  'memory-persona-inspector',
  'connected-tools-drawer',
  'confidence-indicator',
]);

const MULTI_AGENT_IDS = new Set([
  'agent-roster-rail',
  'agent-execution-trace',
  'handoff-divider',
  'parallel-comparison-view',
]);

const DATE_TIME_SCHEDULING_IDS = new Set([
  'date-range-picker',
  'combined-date-time-picker',
  'duration-input',
  'recurrence-builder',
  'month-quarter-year-picker',
  'timezone-selector',
]);

const NUMBER_CURRENCY_IDS = new Set([
  'numeric-stepper',
  'scrubbable-number-field',
  'currency-input',
  'measurement-unit-input',
  'international-phone-input',
  'masked-pattern-input',
]);

const COMPLEX_BUTTONS_IDS = new Set([
  'combo-split-button',
  'hold-to-confirm-button',
  'stateful-async-button',
  'multi-state-cycle-button',
  'speed-dial-button',
]);

const COMPLEX_CONTROLS_IDS = new Set([
  'tri-state-checkbox',
  'dual-thumb-slider',
  'histogram-range-slider',
  'cascading-select',
  'creatable-combobox',
  'rich-selection-cards',
  'rotary-dial',
]);

const CORE_TREND_CHARTS_IDS = new Set([
  'line-multi-series-chart',
  'area-stacked-chart',
  'bar-column-chart',
  'combo-dual-axis-chart',
  'sparkline-chart',
]);

const PART_TO_WHOLE_CHARTS_IDS = new Set([
  'donut-pie-chart',
  'treemap-chart',
  'sunburst-chart',
  'funnel-chart',
  'waterfall-chart',
]);

const STATISTICAL_CHARTS_IDS = new Set([
  'scatter-bubble-plot',
  'histogram-chart',
  'box-whisker-plot',
  'matrix-heatmap',
  'radar-spider-chart',
]);

const RELATIONAL_FLOW_CHARTS_IDS = new Set([
  'sankey-diagram',
  'network-force-graph',
  'chord-diagram',
]);

const KPI_TELEMETRY_CHARTS_IDS = new Set([
  'radial-gauge',
  'bullet-chart',
  'calendar-heatmap',
  'live-telemetry-chart',
]);

const GEOSPATIAL_CHARTS_IDS = new Set([
  'choropleth-map',
  'point-cluster-map',
  'geo-flow-arc-map',
]);

const CHART_CHROME_IDS = new Set([
  'interactive-legend',
  'brush-range-scrubber',
  'chart-crosshair-tooltip',
  'chart-threshold-marker',
]);

const TRANSPORT_PLAYBACK_IDS = new Set([
  'transport-control-bar',
  'timecode-scrubber',
  'jog-shuttle-wheel',
  'frame-stepper-rate-selector',
]);

const TIMELINE_SEQUENCING_IDS = new Set([
  'multi-track-timeline',
  'playhead-scrub-ruler',
  'track-header-strip',
  'clip-trim-handle',
  'keyframe-curve-editor',
  'timeline-zoom-navigator',
]);

const PHOTO_COLOR_GRADING_IDS = new Set([
  'tone-curve-editor',
  'three-way-color-wheels',
  'live-color-scopes',
  'crop-straighten-overlay',
  'layer-blend-stack',
  'eyedropper-pixel-loupe',
  'brush-hud-control',
  'wipe-compare-overlay',
]);

const AUDIO_MIXING_DSP_IDS = new Set([
  'channel-strip-fader',
  'vu-peak-level-meter',
  'stereo-pan-knob',
  'parametric-eq-graph',
  'waveform-spectrogram-view',
  'effects-rack-chain',
]);

const VIEWPORT_EXPORT_IDS = new Set([
  'canvas-zoom-safe-area-bar',
  'export-render-queue',
]);

const FINANCIAL_MARKET_CHARTS_IDS = new Set([
  'candlestick-ohlc-chart',
  'order-book-depth-chart',
  'marimekko-chart',
  'cohort-retention-grid',
  'burndown-burnup-chart',
]);

const SCIENTIFIC_CHARTS_IDS = new Set([
  'violin-plot',
  'ridgeline-plot',
  'parallel-coordinates-plot',
  'contour-density-plot',
  'hexbin-density-plot',
  'polar-area-rose-chart',
  'surface-mesh-3d-plot',
]);

const OBSERVABILITY_WIDGETS_IDS = new Set([
  'flame-graph-chart',
  'distributed-trace-waterfall',
  'uptime-status-bar',
  'service-topology-map',
  'capacity-allocation-strip',
  'anomaly-forecast-chart',
]);

const COMPARISON_STORYTELLING_IDS = new Set([
  'slopegraph-chart',
  'bump-chart',
  'dumbbell-plot',
  'lollipop-chart',
  'waffle-unit-grid',
  'quadrant-matrix',
  'small-multiples-grid',
]);

const FOUNDATIONAL_MICRO_UTILITIES_IDS = new Set([
  'optical-divider',
  'property-grid',
  'avatar-stack',
  'inline-copy-trigger',
  'expandable-text-clamp',
  'marquee-ticker',
  'shortcut-cheat-sheet',
  'scroll-shadow-area',
]);

const DESKTOP_OS_WINDOWING_IDS = new Set([
  'app-dock-bar',
  'window-titlebar',
  'app-menu-bar',
  'workspace-status-bar',
  'miller-columns-browser',
  'radial-context-menu',
  'quick-look-previewer',
]);

const DOCUMENT_KNOWLEDGE_IDS = new Set([
  'slash-command-menu',
  'block-transform-handle',
  'floating-table-of-contents',
  'callout-admonition',
  'link-preview-card',
  'document-page-viewer',
  'formula-spreadsheet-grid',
]);

const DESIGN_3D_SHADER_IDS = new Set([
  'vector-xy-pad',
  'transform-inspector',
  'gradient-stop-editor',
  'spring-easing-picker',
  'optical-material-inspector',
  'alignment-toolbar',
  'asset-swatch-grid',
]);

const ENTERPRISE_OPS_API_IDS = new Set([
  'csv-column-mapper',
  'api-request-builder',
  'feature-flag-rollout',
  'approval-chain-strip',
  'audit-trail-feed',
  'sla-countdown-timer',
]);

const HARDWARE_IOT_TACTILE_IDS = new Set([
  'step-sequencer-matrix',
  'digital-led-readout',
  'thermostat-dial',
  'hardware-port-strip',
  'virtual-joystick-pad',
]);

const FILE_EXPLORER_NAVIGATION_IDS = new Set([
  'editable-path-bar',
  'file-view-mode-bar',
  'dual-pane-commander',
  'mounted-volumes-sidebar',
  'file-metadata-inspector',
  'marquee-selection-box',
  'directory-filter-bar',
]);

const FILE_MANAGEMENT_OPERATIONS_IDS = new Set([
  'file-transfer-queue',
  'file-conflict-dialog',
  'batch-rename-utility',
  'permissions-sharing-matrix',
  'archive-inspector',
  'trash-recovery-banner',
]);

const WINDOW_ANATOMY_CONTROLS_IDS = new Set([
  'merged-window-tab-bar',
  'window-resize-frame',
  'window-utility-controls',
  'floating-inspector-palette',
  'window-attached-sheet',
]);

const WINDOW_MANAGEMENT_TILING_IDS = new Set([
  'snap-zone-overlay',
  'window-layout-popover',
  'window-switcher-overlay',
  'virtual-desktop-bar',
  'window-expose-grid',
  'minimized-window-tray',
]);

const MENUS_LAUNCHERS_IDS = new Set([
  'cascading-submenu',
  'rich-context-menu',
  'app-launcher-menu',
  'system-spotlight-launcher',
  'tear-off-menu',
]);

const SYSTEM_TRAY_CONTROL_CENTER_IDS = new Set([
  'system-tray-cluster',
  'control-center-grid',
  'per-app-audio-mixer',
  'network-vpn-popover',
  'clock-calendar-popover',
]);

const HARDWARE_HUDS_OVERLAYS_IDS = new Set([
  'hardware-osd-hud',
  'lock-screen-overlay',
  'session-power-overlay',
  'task-manager-dialog',
  'screen-capture-hud',
]);

const DESKTOP_SURFACES_DIALOGS_IDS = new Set([
  'desktop-icon-canvas',
  'desktop-widget-frame',
  'system-preferences-shell',
  'system-file-dialog',
  'system-about-card',
]);

const GRADIENT_AI_GLOW_FX_IDS = new Set([
  'prismatic-cursor-halo',
  'ai-focus-ring',
  'fluid-mesh-canvas',
  'gradient-text-selection',
  'ambient-aura-bleed',
  'reactive-input-shimmer',
  'iridescent-rim-surface',
  'stateful-energy-ribbon',
]);

const SHADER_OPTICAL_FX_IDS = new Set([
  'refractive-lens-container',
  'chromatic-dispersion-edge',
  'caustic-light-layer',
  'frosted-grain-overlay',
  'liquid-ripple-trigger',
  'holographic-foil-sheen',
  'metaball-fluid-backdrop',
  'optical-depth-vignette',
]);

const LOADERS_SKELETONS_TRANSITIONS_IDS = new Set([
  'refractive-skeleton',
  'orbital-ring-spinner',
  'ai-thinking-orb',
  'segmented-glass-progress',
  'streaming-token-reveal',
  'data-grid-row-shimmer',
  'acoustic-activity-bar',
  'pipeline-pulse-loader',
  'scanline-radar-sweep',
]);

const MOTION_GESTURES_SCROLL_IDS = new Set([
  'layout-motion-box',
  'shared-element-transition',
  'animate-presence',
  'gesture-surface',
  'magnetic-cursor',
  'scroll-linked-stage',
  'spatial-depth-deck',
]);

const ANIMATED_MEDIA_TOOLING_IDS = new Set([
  'animate-number',
  'split-text-reveal',
  'svg-path-animator',
  'morphing-media-gallery',
  'motion-studio',
  'motion-performance-doctor',
]);

const OPTICAL_MATERIAL_A11Y_DX_IDS = new Set([
  'adaptive-contrast-glass',
  'optical-material-surface',
  'ambient-accent-extractor',
  'focus-prismatic-ring',
  'live-announcer-region',
  'slot-polymorphic',
  'optical-card-compound',
]);

const PROPERTY_SHEETS_DIALOGS_IDS = new Set([
  'tabbed-property-sheet',
  'category-tree-property-dialog',
  'configuration-scope-bar',
  'group-box-frame',
  'configuration-wizard',
]);

const PROPERTY_INSPECTORS_EDITORS_IDS = new Set([
  'object-property-grid',
  'ellipsis-sub-dialog-cell',
  'bitmask-flags-checklist',
  'collection-item-editor',
  'parameter-signature-builder',
  'value-override-indicator',
]);

const VISUAL_FORM_DESIGNERS_IDS = new Set([
  'component-toolbox-palette',
  'visual-design-surface',
  'component-tray-shelf',
  'tab-order-overlay',
  'anchor-dock-selector',
  'event-signal-binding-grid',
]);

const IDE_BUILD_DEBUGGING_IDS = new Set([
  'compiler-flag-matrix',
  'environment-path-editor',
  'watch-locals-inspector',
  'call-stack-thread-switcher',
  'problems-diagnostics-list',
  'object-browser-explorer',
]);

const OBSERVABILITY_METRICS_IDS = new Set([
  'host-container-hex-map',
  'global-timeframe-picker',
  'template-variable-bar',
  'query-threshold-kpi-tile',
  'ranked-breakdown-list',
  'period-change-widget',
  'metric-tag-query-builder',
]);

const LOGS_APM_INCIDENTS_IDS = new Set([
  'log-explorer-live-tail',
  'log-pattern-clusterer',
  'event-deployment-overlay',
  'log-context-drawer',
  'facet-tag-sidebar',
  'service-red-metrics-card',
  'trace-waterfall-inspector',
  'continuous-profiler-view',
  'error-tracking-grouper',
  'service-dependency-map',
  'slo-error-budget-tracker',
  'monitor-status-matrix',
  'heartbeat-check-tile',
  'synthetic-step-viewer',
  'incident-responder-rail',
  'investigation-notebook',
  'synchronized-crosshair-bar',
  'collapsible-widget-group',
]);

const VISUAL_PAGE_BUILDER_IDS = new Set([
  'fluid-grid-snap-canvas',
  'section-wrapper-action-bar',
  'insertion-drop-indicator',
  'floating-block-toolbar',
  'box-model-spacing-editor',
  'image-focal-point-picker',
  'breakpoint-viewport-switcher',
  'section-block-outline-tree',
  'section-template-catalog',
  'block-picker-popover',
  'site-page-tree-manager',
  'dynamic-collection-binder',
  'synced-section-manager',
]);

const SITE_STYLES_PUBLISHING_SEO_IDS = new Set([
  'color-theme-palette-matrix',
  'typography-pairing-picker',
  'global-button-style-customizer',
  'section-background-inspector',
  'section-shape-divider-picker',
  'custom-code-injection-drawer',
  'publish-schedule-status-bar',
  'seo-og-card-previewer',
  'media-asset-library-drawer',
  'url-redirect-mapping-table',
  'a11y-contrast-audit-panel',
]);

const INFINITE_CANVAS_PRIMITIVES_IDS = new Set([
  'canvas-minimap-navigator',
  'canvas-zoom-fit-hud',
  'select-pan-mode-switcher',
  'frame-outline-drawer',
  'canvas-grid-snap-popover',
  'deep-link-focus-halo',
  'floating-creation-dock',
  'sticky-note-bulk-creator',
  'smart-connector-anchors',
  'artboard-frame-container',
  'freehand-smart-draw-bar',
  'mind-map-branch-node',
  'spatial-card-embed',
]);

const SPATIAL_MULTIPLAYER_FACILITATION_IDS = new Set([
  'auto-tidy-grid-handles',
  'dynamic-alignment-guides',
  'affinity-cluster-action',
  'two-tier-object-lock',
  'object-type-transformer',
  'laser-pointer-trail',
  'multiplayer-cursor-chat',
  'follow-me-broadcast-control',
  'shared-workshop-timer',
  'dot-voting-session-bar',
  'blind-brainstorm-toggle',
  'spatial-presentation-player',
  'spatial-comment-pin-filter',
  'stamp-reaction-emote-wheel',
]);

const CREATIVE_TOOLBARS_COLOR_IDS = new Set([
  'tool-options-bar',
  'contextual-task-bar',
  'object-formatting-bar',
  'workspace-layout-switcher',
  'quick-actions-macro-bar',
  'hue-saturation-range-panel',
  'levels-black-white-slider',
  'color-balance-split-toning',
  'vibrance-exposure-strip',
  'selective-color-channel-mixer',
  'foreground-background-color-well',
  'color-harmony-spectrum-wheel',
  'lut-color-preset-browser',
]);

const VECTOR_MASK_DIAGRAM_IDS = new Set([
  'selection-mode-boolean-bar',
  'select-mask-edge-refinement',
  'vector-path-anchor-bar',
  'pathfinder-shape-boolean-bar',
  'stroke-dash-endpoint-configurator',
  'free-transform-warp-grid-bar',
  'layer-styles-fx-stack',
  'shape-library-stencil-manager',
  'swimlane-pool-configurator',
  'conditional-formatting-rule-builder',
  'data-linking-fields-inspector',
  'line-routing-jump-style-bar',
  'hotspot-state-layer-manager',
]);

const FRAME_ANIMATION_AUTOMATION_IDS = new Set([
  'frame-animation-strip',
  'onion-skinning-ghost-control',
  'frame-tweening-generator',
  'loop-frame-disposal-bar',
  'sprite-sheet-previewer',
  'history-states-snapshot-scrubber',
  'actions-macro-recorder-panel',
]);

export function ComponentLiveDemo({ componentId }: ComponentLiveDemoProps) {
  if (LAYOUT_IDS.has(componentId)) {
    return <LayoutDemos componentId={componentId} />;
  }
  if (DATAVIZ_IDS.has(componentId)) {
    return <DataVizDemos componentId={componentId} />;
  }
  if (SEARCH_IDS.has(componentId)) {
    return <SearchDemos componentId={componentId} />;
  }
  if (RICH_INPUT_IDS.has(componentId)) {
    return <RichInputDemos componentId={componentId} />;
  }
  if (DRAG_DROP_IDS.has(componentId)) {
    return <DragDropDemos componentId={componentId} />;
  }
  if (COLLABORATION_IDS.has(componentId)) {
    return <CollaborationDemos componentId={componentId} />;
  }
  if (AI_CONVERSATIONAL_IDS.has(componentId)) {
    return <AiConversationalDemos componentId={componentId} />;
  }
  if (MEDIA_SPATIAL_IDS.has(componentId)) {
    return <MediaSpatialDemos componentId={componentId} />;
  }
  if (SECURITY_AUTH_IDS.has(componentId)) {
    return <SecurityAuthDemos componentId={componentId} />;
  }
  if (COMMERCE_BILLING_IDS.has(componentId)) {
    return <CommerceBillingDemos componentId={componentId} />;
  }
  if (MOBILE_UTILITIES_IDS.has(componentId)) {
    return <MobileUtilitiesDemos componentId={componentId} />;
  }
  if (CLI_TERMINAL_IDS.has(componentId)) {
    return <CliTerminalDemos componentId={componentId} />;
  }
  if (AI_AGENT_CONTROL_IDS.has(componentId)) {
    return <AiAgentControlDemos componentId={componentId} />;
  }
  if (AI_CONTEXT_MEMORY_IDS.has(componentId)) {
    return <AiContextMemoryDemos componentId={componentId} />;
  }
  if (MULTI_AGENT_IDS.has(componentId)) {
    return <MultiAgentDemos componentId={componentId} />;
  }
  if (DATE_TIME_SCHEDULING_IDS.has(componentId)) {
    return <DateTimeSchedulingDemos componentId={componentId} />;
  }
  if (NUMBER_CURRENCY_IDS.has(componentId)) {
    return <NumberCurrencyDemos componentId={componentId} />;
  }
  if (COMPLEX_BUTTONS_IDS.has(componentId)) {
    return <ComplexButtonsDemos componentId={componentId} />;
  }
  if (COMPLEX_CONTROLS_IDS.has(componentId)) {
    return <ComplexControlsDemos componentId={componentId} />;
  }
  if (CORE_TREND_CHARTS_IDS.has(componentId)) {
    return <CoreTrendChartsDemos componentId={componentId} />;
  }
  if (PART_TO_WHOLE_CHARTS_IDS.has(componentId)) {
    return <PartToWholeChartsDemos componentId={componentId} />;
  }
  if (STATISTICAL_CHARTS_IDS.has(componentId)) {
    return <StatisticalChartsDemos componentId={componentId} />;
  }
  if (RELATIONAL_FLOW_CHARTS_IDS.has(componentId)) {
    return <RelationalFlowChartsDemos componentId={componentId} />;
  }
  if (KPI_TELEMETRY_CHARTS_IDS.has(componentId)) {
    return <KpiTelemetryChartsDemos componentId={componentId} />;
  }
  if (GEOSPATIAL_CHARTS_IDS.has(componentId)) {
    return <GeospatialChartsDemos componentId={componentId} />;
  }
  if (CHART_CHROME_IDS.has(componentId)) {
    return <ChartChromeDemos componentId={componentId} />;
  }
  if (TRANSPORT_PLAYBACK_IDS.has(componentId)) {
    return <TransportPlaybackDemos componentId={componentId} />;
  }
  if (TIMELINE_SEQUENCING_IDS.has(componentId)) {
    return <TimelineSequencingDemos componentId={componentId} />;
  }
  if (PHOTO_COLOR_GRADING_IDS.has(componentId)) {
    return <PhotoColorGradingDemos componentId={componentId} />;
  }
  if (AUDIO_MIXING_DSP_IDS.has(componentId)) {
    return <AudioMixingDemos componentId={componentId} />;
  }
  if (VIEWPORT_EXPORT_IDS.has(componentId)) {
    return <ViewportExportDemos componentId={componentId} />;
  }
  if (FINANCIAL_MARKET_CHARTS_IDS.has(componentId)) {
    return <FinancialMarketChartsDemos componentId={componentId} />;
  }
  if (SCIENTIFIC_CHARTS_IDS.has(componentId)) {
    return <ScientificChartsDemos componentId={componentId} />;
  }
  if (OBSERVABILITY_WIDGETS_IDS.has(componentId)) {
    return <ObservabilityWidgetsDemos componentId={componentId} />;
  }
  if (COMPARISON_STORYTELLING_IDS.has(componentId)) {
    return <ComparisonStorytellingDemos componentId={componentId} />;
  }
  if (FOUNDATIONAL_MICRO_UTILITIES_IDS.has(componentId)) {
    return <FoundationalMicroUtilitiesDemos componentId={componentId} />;
  }
  if (DESKTOP_OS_WINDOWING_IDS.has(componentId)) {
    return <DesktopOsWindowingDemos componentId={componentId} />;
  }
  if (DOCUMENT_KNOWLEDGE_IDS.has(componentId)) {
    return <DocumentKnowledgeDemos componentId={componentId} />;
  }
  if (DESIGN_3D_SHADER_IDS.has(componentId)) {
    return <Design3dShaderDemos componentId={componentId} />;
  }
  if (ENTERPRISE_OPS_API_IDS.has(componentId)) {
    return <EnterpriseOpsApiDemos componentId={componentId} />;
  }
  if (HARDWARE_IOT_TACTILE_IDS.has(componentId)) {
    return <HardwareIotTactileDemos componentId={componentId} />;
  }
  if (FILE_EXPLORER_NAVIGATION_IDS.has(componentId)) {
    return <FileExplorerNavigationDemos componentId={componentId} />;
  }
  if (FILE_MANAGEMENT_OPERATIONS_IDS.has(componentId)) {
    return <FileManagementOperationsDemos componentId={componentId} />;
  }
  if (WINDOW_ANATOMY_CONTROLS_IDS.has(componentId)) {
    return <WindowAnatomyControlsDemos componentId={componentId} />;
  }
  if (WINDOW_MANAGEMENT_TILING_IDS.has(componentId)) {
    return <WindowManagementTilingDemos componentId={componentId} />;
  }
  if (MENUS_LAUNCHERS_IDS.has(componentId)) {
    return <MenusLaunchersDemos componentId={componentId} />;
  }
  if (SYSTEM_TRAY_CONTROL_CENTER_IDS.has(componentId)) {
    return <SystemTrayControlCenterDemos componentId={componentId} />;
  }
  if (HARDWARE_HUDS_OVERLAYS_IDS.has(componentId)) {
    return <HardwareHudsOverlaysDemos componentId={componentId} />;
  }
  if (DESKTOP_SURFACES_DIALOGS_IDS.has(componentId)) {
    return <DesktopSurfacesDialogsDemos componentId={componentId} />;
  }
  if (GRADIENT_AI_GLOW_FX_IDS.has(componentId)) {
    return <GradientAiGlowFxDemos componentId={componentId} />;
  }
  if (SHADER_OPTICAL_FX_IDS.has(componentId)) {
    return <ShaderOpticalFxDemos componentId={componentId} />;
  }
  if (LOADERS_SKELETONS_TRANSITIONS_IDS.has(componentId)) {
    return <LoadersSkeletonsTransitionsDemos componentId={componentId} />;
  }
  if (MOTION_GESTURES_SCROLL_IDS.has(componentId)) {
    return <MotionGesturesScrollDemos componentId={componentId} />;
  }
  if (ANIMATED_MEDIA_TOOLING_IDS.has(componentId)) {
    return <AnimatedMediaToolingDemos componentId={componentId} />;
  }
  if (OPTICAL_MATERIAL_A11Y_DX_IDS.has(componentId)) {
    return <OpticalMaterialA11yDxDemos componentId={componentId} />;
  }
  if (PROPERTY_SHEETS_DIALOGS_IDS.has(componentId)) {
    return <PropertySheetsDialogsDemos componentId={componentId} />;
  }
  if (PROPERTY_INSPECTORS_EDITORS_IDS.has(componentId)) {
    return <PropertyInspectorsEditorsDemos componentId={componentId} />;
  }
  if (VISUAL_FORM_DESIGNERS_IDS.has(componentId)) {
    return <VisualFormDesignersDemos componentId={componentId} />;
  }
  if (IDE_BUILD_DEBUGGING_IDS.has(componentId)) {
    return <IdeBuildDebuggingDemos componentId={componentId} />;
  }
  if (OBSERVABILITY_METRICS_IDS.has(componentId)) {
    return <ObservabilityMetricsDemos componentId={componentId} />;
  }
  if (LOGS_APM_INCIDENTS_IDS.has(componentId)) {
    return <LogsApmIncidentsDemos componentId={componentId} />;
  }
  if (VISUAL_PAGE_BUILDER_IDS.has(componentId)) {
    return <VisualPageBuilderDemos componentId={componentId} />;
  }
  if (SITE_STYLES_PUBLISHING_SEO_IDS.has(componentId)) {
    return <SiteStylesPublishingSeoDemos componentId={componentId} />;
  }
  if (INFINITE_CANVAS_PRIMITIVES_IDS.has(componentId)) {
    return <InfiniteCanvasPrimitivesDemos componentId={componentId} />;
  }
  if (SPATIAL_MULTIPLAYER_FACILITATION_IDS.has(componentId)) {
    return <SpatialMultiplayerFacilitationDemos componentId={componentId} />;
  }
  if (CREATIVE_TOOLBARS_COLOR_IDS.has(componentId)) {
    return <CreativeToolbarsColorDemos componentId={componentId} />;
  }
  if (VECTOR_MASK_DIAGRAM_IDS.has(componentId)) {
    return <VectorMaskDiagramDemos componentId={componentId} />;
  }
  if (FRAME_ANIMATION_AUTOMATION_IDS.has(componentId)) {
    return <FrameAnimationAutomationDemos componentId={componentId} />;
  }
  return <CoreDemos componentId={componentId} />;
}
