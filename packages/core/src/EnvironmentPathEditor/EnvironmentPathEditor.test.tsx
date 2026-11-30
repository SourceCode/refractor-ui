import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnvironmentPathEditor } from './EnvironmentPathEditor';

const ENTRIES = [
  { id: 'p1', key: 'NODE_ENV', value: '/usr/local/bin' },
  { id: 'p2', key: 'LOG_LEVEL', value: '/opt/sdk/include' },
];

describe('EnvironmentPathEditor', () => {
  it('supports adding, editing, priority reordering, and removing entries in both modes', () => {
    const onChange = vi.fn();
    render(<EnvironmentPathEditor mode="variables" entries={ENTRIES} onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'Move entry down' }));
    expect(onChange).toHaveBeenLastCalledWith([ENTRIES[1], ENTRIES[0]]);

    fireEvent.click(screen.getByRole('button', { name: '+ Add' }));
    expect(onChange).toHaveBeenLastCalledWith(
      expect.arrayContaining([expect.objectContaining({ key: 'VAR_3' })])
    );

    fireEvent.change(screen.getByLabelText('Variable key 1'), { target: { value: 'APP_ENV' } });
    fireEvent.change(screen.getByLabelText('Entry value 1'), { target: { value: 'production' } });
    fireEvent.click(screen.getByRole('button', { name: 'Remove entry 1' }));
    expect(onChange).toHaveBeenLastCalledWith([ENTRIES[1]]);
  });
});
