import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CallStackThreadSwitcher } from './CallStackThreadSwitcher';

const THREADS = [
  {
    id: 'main',
    name: 'Main Thread #1',
    state: 'paused' as const,
    frames: [
      { id: 'f0', fnName: 'renderGlass', file: 'ShaderPool.ts', line: 112 },
      { id: 'f1', fnName: 'flushFrame', file: 'App.tsx', line: 44 },
    ],
  },
  {
    id: 'worker',
    name: 'Worker #2',
    state: 'running' as const,
    frames: [{ id: 'w0', fnName: 'parseAst', file: 'worker.ts', line: 19 }],
  },
];

describe('CallStackThreadSwitcher', () => {
  it('switches threads and invokes onSelectFrame when clicking a stack frame', () => {
    const onThreadChange = vi.fn();
    const onSelectFrame = vi.fn();

    render(
      <CallStackThreadSwitcher
        threads={THREADS}
        activeThreadId="main"
        onThreadChange={onThreadChange}
        onSelectFrame={onSelectFrame}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /flushFrame/ }));
    expect(onSelectFrame).toHaveBeenCalledWith(THREADS[0]!.frames[1]);

    fireEvent.change(screen.getByLabelText('Active debug thread'), { target: { value: 'worker' } });
    expect(onThreadChange).toHaveBeenCalledWith('worker');
  });
});
