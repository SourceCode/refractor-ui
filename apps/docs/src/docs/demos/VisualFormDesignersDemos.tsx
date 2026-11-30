import { useState } from 'react';
import {
  AnchorDockSelector,
  ComponentToolboxPalette,
  ComponentTrayShelf,
  EventSignalBindingGrid,
  TabOrderOverlay,
  VisualDesignSurface,
  type AnchorEdge,
  type DockMode,
  type EventSignalBindingRow,
  type TabOrderControlItem,
} from '@refractor-ui/core';

export interface VisualFormDesignersDemosProps {
  componentId: string;
}

export function VisualFormDesignersDemos({ componentId }: VisualFormDesignersDemosProps) {
  const [traySelected, setTraySelected] = useState('timer1');
  const [tabControls, setTabControls] = useState<TabOrderControlItem[]>([
    { id: 'u', label: 'Username Field', tabIndexOrder: 1 },
    { id: 'p', label: 'Password Field', tabIndexOrder: 2 },
    { id: 'r', label: 'Remember Me', tabIndexOrder: 3 },
    { id: 's', label: 'Sign In Button', tabIndexOrder: 4 },
  ]);
  const [anchors, setAnchors] = useState<AnchorEdge[]>(['top', 'left']);
  const [dock, setDock] = useState<DockMode>('none');
  const [bindings, setBindings] = useState<EventSignalBindingRow[]>([
    { eventName: 'OnClick', category: 'Action', boundHandler: 'handleSubmit' },
    { eventName: 'OnChange', category: 'Data', boundHandler: '' },
    { eventName: 'OnResize', category: 'Layout', boundHandler: 'handleLayoutSync' },
  ]);

  if (componentId === 'component-toolbox-palette') {
    return (
      <ComponentToolboxPalette
        items={[
          { id: 'btn', label: 'PrimaryButton', category: 'Common Controls', kind: 'Button' },
          { id: 'txt', label: 'TextInput', category: 'Common Controls', kind: 'Input' },
          { id: 'gb', label: 'GroupBoxFrame', category: 'Containers', kind: 'Frame' },
          { id: 'grid', label: 'ObjectPropertyGrid', category: 'Data & Inspectors', kind: 'Grid' },
        ]}
      />
    );
  }

  if (componentId === 'visual-design-surface') {
    return (
      <VisualDesignSurface
        nodes={[
          { id: 'hdr', label: 'TitleBar', x: 16, y: 16, width: 220, height: 34 },
          { id: 'inp', label: 'SearchField', x: 16, y: 68, width: 220, height: 36 },
          { id: 'cta', label: 'ApplyButton', x: 16, y: 122, width: 112, height: 34 },
        ]}
      />
    );
  }

  if (componentId === 'component-tray-shelf') {
    return (
      <ComponentTrayShelf
        selectedId={traySelected}
        onSelect={setTraySelected}
        components={[
          { id: 'timer1', name: 'refreshTimer', typeName: 'Timer' },
          { id: 'adapter1', name: 'sqlAdapter', typeName: 'DataAdapter' },
          { id: 'watcher1', name: 'configWatcher', typeName: 'FileSystemWatcher' },
        ]}
      />
    );
  }

  if (componentId === 'tab-order-overlay') {
    return <TabOrderOverlay controls={tabControls} active onOrderChange={setTabControls} />;
  }

  if (componentId === 'anchor-dock-selector') {
    return (
      <AnchorDockSelector
        anchors={anchors}
        onAnchorsChange={setAnchors}
        dock={dock}
        onDockChange={setDock}
      />
    );
  }

  return (
    <EventSignalBindingGrid
      bindings={bindings}
      availableHandlers={['handleSubmit', 'handleFieldChange', 'handleLayoutSync']}
      onBindChange={(ev, handler) =>
        setBindings((prev) =>
          prev.map((row) => (row.eventName === ev ? { ...row, boundHandler: handler } : row))
        )
      }
      onScaffoldHandler={(ev) =>
        setBindings((prev) =>
          prev.map((row) =>
            row.eventName === ev ? { ...row, boundHandler: `on${ev.replace(/^On/, '')}Handler` } : row
          )
        )
      }
    />
  );
}
