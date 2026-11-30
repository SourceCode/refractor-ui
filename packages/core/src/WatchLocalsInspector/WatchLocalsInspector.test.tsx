import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { WatchLocalsInspector } from './WatchLocalsInspector';

const VARS = [
  {
    id: 'v1',
    name: 'themeState',
    value: '{ mode: "dark" }',
    typeName: 'PrismTheme',
    pinned: false,
    children: [{ id: 'v1-mode', name: 'mode', value: '"dark"', typeName: 'string', pinned: true }],
  },
];

describe('WatchLocalsInspector', () => {
  it('expands/collapses nested variables, edits values inline, and toggles pin-to-source', () => {
    const onValueEdit = vi.fn();
    const onTogglePin = vi.fn();
    render(
      <WatchLocalsInspector
        variables={VARS}
        onValueEdit={onValueEdit}
        onTogglePin={onTogglePin}
      />
    );

    expect(screen.getByLabelText('Value of mode')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Value of mode'), { target: { value: '"light"' } });
    expect(onValueEdit).toHaveBeenCalledWith('v1-mode', '"light"');

    fireEvent.click(screen.getByRole('button', { name: 'Pin themeState to source' }));
    expect(onTogglePin).toHaveBeenCalledWith('v1');

    fireEvent.click(screen.getByRole('button', { name: 'Collapse themeState' }));
    expect(screen.queryByLabelText('Value of mode')).not.toBeInTheDocument();
  });
});
