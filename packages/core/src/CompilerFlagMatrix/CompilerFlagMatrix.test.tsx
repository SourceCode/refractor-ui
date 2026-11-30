import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { buildCompilerCommandLine, CompilerFlagMatrix } from './CompilerFlagMatrix';

const FLAGS = [
  { id: 'wall', label: 'All Warnings', kind: 'boolean' as const, flag: '-Wall', value: true },
  {
    id: 'opt',
    label: 'Optimization',
    kind: 'enum' as const,
    flag: '-',
    value: 'O2',
    choices: [
      { label: 'O0 (Debug)', flagValue: 'O0' },
      { label: 'O2 (Balanced)', flagValue: 'O2' },
      { label: 'O3 (Aggressive)', flagValue: 'O3' },
    ],
  },
];

describe('CompilerFlagMatrix', () => {
  it('renders live generated command line and updates flags on toggle/select', () => {
    const onChange = vi.fn();
    expect(buildCompilerCommandLine('clang++', FLAGS)).toBe('clang++ -Wall -O2');

    render(<CompilerFlagMatrix executable="clang++" options={FLAGS} onChange={onChange} />);
    expect(screen.getByTestId('compiler-command-preview')).toHaveTextContent('clang++ -Wall -O2');

    fireEvent.click(screen.getByLabelText(/All Warnings/));
    fireEvent.change(screen.getByLabelText('Optimization'), { target: { value: 'O3' } });
    expect(onChange).toHaveBeenCalledTimes(2);
  });
});
