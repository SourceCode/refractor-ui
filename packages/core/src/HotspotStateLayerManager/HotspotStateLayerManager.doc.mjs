export const docs = {
  name: 'HotspotStateLayerManager',
  displayName: 'Hotspot & State Layer Manager',
  group: 'Diagramming, Shapes & Smart Containers',
  category: 'diagramming-shapes',
  keywords: ['hotspot', 'layers', 'state', 'interactive', 'show-layer', 'hide-layer', 'toggle-layer', 'external-link', 'diagram'],
  usage: {
    description:
      'Diagram layer panel letting designers toggle visibility per layer and attach clickable Action Hotspots (show-layer, hide-layer, toggle-layer, external-link) to shapes with live interactive test triggers.',
    bestPractices: [
      { guidance: true, description: 'Use the Test trigger button on each hotspot to verify interactive layer transitions before publishing the diagram.' },
    ],
    accessibility: [
      {
        name: 'Interactive Layer Feedback',
        criterion: '4.1.3 Status Messages',
        requirement: 'Layer visibility toggles expose aria-pressed and test-trigger actions report execution via an aria-live status region',
        description: 'Designers using assistive tech can test hotspot actions and verify resulting layer states.',
      },
    ],
  },
  props: [
    { name: 'defaultLayers', type: 'ReadonlyArray<DiagramStateLayer>', defaultValue: '3 diagram layers', description: 'Initial diagram layers and visibility flags.' },
    { name: 'defaultHotspots', type: 'ReadonlyArray<ActionHotspotDef>', defaultValue: '2 sample hotspots', description: 'Initial clickable action hotspots.' },
    { name: 'onLayersChange', type: '(layers: ReadonlyArray<DiagramStateLayer>) => void', defaultValue: 'undefined', description: 'Callback fired when layer visibility changes.' },
    { name: 'onHotspotsChange', type: '(hotspots: ReadonlyArray<ActionHotspotDef>) => void', defaultValue: 'undefined', description: 'Callback fired when hotspots are added, edited, or removed.' },
    { name: 'onTriggerHotspot', type: '(hotspot: ActionHotspotDef) => void', defaultValue: 'undefined', description: 'Callback fired when a hotspot Test button is clicked.' },
  ],
  examples: [`<HotspotStateLayerManager />`],
};
