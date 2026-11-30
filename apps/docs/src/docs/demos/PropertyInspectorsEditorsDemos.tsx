import { useState } from 'react';
import {
  BitmaskFlagsChecklist,
  CollectionItemEditor,
  EllipsisSubDialogCell,
  ObjectPropertyGrid,
  ParameterSignatureBuilder,
  ValueOverrideIndicator,
  type CollectionItemRecord,
  type ParameterSignatureRow,
} from '@refractor-ui/core';

export interface PropertyInspectorsEditorsDemosProps {
  componentId: string;
}

const BITMASK_FLAGS = [
  { constant: 'WS_VISIBLE', bit: 1 },
  { constant: 'WS_BORDER', bit: 2 },
  { constant: 'WS_CAPTION', bit: 4 },
  { constant: 'WS_THICKFRAME', bit: 8 },
];

export function PropertyInspectorsEditorsDemos({ componentId }: PropertyInspectorsEditorsDemosProps) {
  const [cellPath, setCellPath] = useState('dist/shaders/refraction.glsl');
  const [mask, setMask] = useState(3);
  const [items, setItems] = useState<CollectionItemRecord[]>([
    { id: 'c1', label: 'Column: Symbol', fields: { name: 'Symbol', width: '160px' } },
    { id: 'c2', label: 'Column: Value', fields: { name: 'Value', width: '220px' } },
  ]);
  const [params, setParams] = useState<ParameterSignatureRow[]>([
    { id: 'p1', name: 'ior', dataType: 'number', defaultValue: '1.48', modifiers: ['const'] },
    { id: 'p2', name: 'dispersion', dataType: 'number', defaultValue: '0.28', modifiers: ['optional'] },
  ]);
  const [optLevel, setOptLevel] = useState('-O3');

  if (componentId === 'object-property-grid') {
    return (
      <ObjectPropertyGrid
        objects={[
          {
            id: 'btnSubmit',
            name: 'btnSubmit',
            typeName: 'PrimaryButton',
            fields: [
              { key: 'text', label: 'Text', category: 'Appearance', description: 'Visible caption on the glass capsule.', kind: 'text', value: 'Deploy Release' },
              { key: 'width', label: 'Width', category: 'Layout', description: 'Explicit control width in pixels.', kind: 'number', value: 168 },
              { key: 'enabled', label: 'Enabled', category: 'Behavior', description: 'Toggles interactive focus and clicks.', kind: 'boolean', value: true },
              { key: 'material', label: 'Material', category: 'Appearance', description: 'Optical glass thickness tier.', kind: 'enum', value: 'prism', options: ['wafer', 'lens', 'prism'] },
            ],
          },
        ]}
      />
    );
  }

  if (componentId === 'ellipsis-sub-dialog-cell') {
    return (
      <EllipsisSubDialogCell
        propertyName="ShaderOutputPath"
        value={cellPath}
        editorKind="path"
        onCommit={setCellPath}
      />
    );
  }

  if (componentId === 'bitmask-flags-checklist') {
    return <BitmaskFlagsChecklist flags={BITMASK_FLAGS} value={mask} onChange={(next) => setMask(next)} />;
  }

  if (componentId === 'collection-item-editor') {
    return <CollectionItemEditor title="DataGrid Columns" items={items} onChange={setItems} />;
  }

  if (componentId === 'parameter-signature-builder') {
    return <ParameterSignatureBuilder symbolName="configureOptics" parameters={params} onChange={setParams} />;
  }

  return (
    <ValueOverrideIndicator
      label="Optimization Level"
      defaultValue="-O2"
      value={optLevel}
      onReset={() => setOptLevel('-O2')}
    />
  );
}
