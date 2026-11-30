import { useState } from 'react';
import {
  CallStackThreadSwitcher,
  CompilerFlagMatrix,
  EnvironmentPathEditor,
  ObjectBrowserExplorer,
  ProblemsDiagnosticsList,
  WatchLocalsInspector,
  type CompilerFlagOption,
  type EnvPathEntry,
  type WatchVariableNode,
} from '@refractor-ui/core';

export interface IdeBuildDebuggingDemosProps {
  componentId: string;
}

export function IdeBuildDebuggingDemos({ componentId }: IdeBuildDebuggingDemosProps) {
  const [flags, setFlags] = useState<CompilerFlagOption[]>([
    { id: 'wall', label: 'All Warnings', kind: 'boolean', flag: '-Wall', value: true },
    { id: 'lto', label: 'Link-Time Opt', kind: 'boolean', flag: '-flto', value: false },
    {
      id: 'opt',
      label: 'Optimization',
      kind: 'enum',
      flag: '-',
      value: 'O2',
      choices: [
        { label: 'O0 (Debug)', flagValue: 'O0' },
        { label: 'O2 (Balanced)', flagValue: 'O2' },
        { label: 'O3 (Max)', flagValue: 'O3' },
      ],
    },
  ]);
  const [paths, setPaths] = useState<EnvPathEntry[]>([
    { id: 'p1', value: '$(ProjectDir)\\include' },
    { id: 'p2', value: '$(SDKRoot)\\shaders\\glsl' },
  ]);
  const [vars, setVars] = useState<WatchVariableNode[]>([
    {
      id: 'v1',
      name: 'opticsState',
      value: '{ ior: 1.48, blur: 14 }',
      typeName: 'OpticalConfig',
      pinned: true,
      children: [
        { id: 'v1-ior', name: 'ior', value: '1.48', typeName: 'number' },
        { id: 'v1-blur', name: 'blur', value: '14', typeName: 'number' },
      ],
    },
  ]);
  const [threadId, setThreadId] = useState('main');

  if (componentId === 'compiler-flag-matrix') {
    return <CompilerFlagMatrix executable="clang++" options={flags} onChange={setFlags} />;
  }

  if (componentId === 'environment-path-editor') {
    return <EnvironmentPathEditor mode="paths" entries={paths} onChange={setPaths} />;
  }

  if (componentId === 'watch-locals-inspector') {
    return (
      <WatchLocalsInspector
        variables={vars}
        onTogglePin={(id) =>
          setVars((prev) =>
            prev.map((v) => (v.id === id ? { ...v, pinned: !v.pinned } : v))
          )
        }
      />
    );
  }

  if (componentId === 'call-stack-thread-switcher') {
    return (
      <CallStackThreadSwitcher
        activeThreadId={threadId}
        onThreadChange={setThreadId}
        threads={[
          {
            id: 'main',
            name: 'Main Thread #1',
            state: 'paused',
            frames: [
              { id: 'f0', fnName: 'renderOpticalPass', file: 'ShaderPool.ts', line: 108 },
              { id: 'f1', fnName: 'flushLayoutFlip', file: 'LayoutMotionBox.tsx', line: 74 },
            ],
          },
          {
            id: 'worker',
            name: 'AST Worker #2',
            state: 'running',
            frames: [{ id: 'w0', fnName: 'auditMotionSource', file: 'motionScore.ts', line: 112 }],
          },
        ]}
      />
    );
  }

  if (componentId === 'problems-diagnostics-list') {
    return (
      <ProblemsDiagnosticsList
        diagnostics={[
          { id: 'd1', severity: 'error', code: 'TS2322', message: 'Type mismatch in OpticalMaterialTier', file: 'Surface.tsx', line: 42 },
          { id: 'd2', severity: 'warning', code: 'REF012', message: 'Consider wafer tier for nested blur', file: 'Toolbar.tsx', line: 19 },
          { id: 'd3', severity: 'info', code: 'OPT100', message: 'Shader pooled via shared WebGL context', file: 'Canvas.tsx', line: 8 },
        ]}
      />
    );
  }

  return (
    <ObjectBrowserExplorer
      namespaces={[
        {
          id: 'core',
          name: '@refractor-ui/core',
          types: [
            {
              id: 'pool',
              name: 'OpticalShaderPool',
              kind: 'class',
              members: [
                { id: 'reg', name: 'register', signature: 'register(canvas: HTMLCanvasElement, kind: OpticalShaderKind): string', summary: 'Registers a glass surface onto the shared offscreen WebGL context.' },
                { id: 'stats', name: 'getStats', signature: 'getStats(): ShaderPoolStats', summary: 'Returns active slot counts and renderer fallback telemetry.' },
              ],
            },
          ],
        },
        {
          id: 'motion',
          name: '@refractor-ui/motion',
          types: [
            {
              id: 'spring',
              name: 'SpringPhysicsConfig',
              kind: 'interface',
              members: [
                { id: 'stiff', name: 'stiffness', signature: 'stiffness: number', summary: 'Spring tension in N/m used by simulateSpring and compileSpringToCssLinear.' },
              ],
            },
          ],
        },
      ]}
    />
  );
}
