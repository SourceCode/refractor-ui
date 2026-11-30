import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EventSignalBindingGrid } from './EventSignalBindingGrid';

const BINDINGS = [
  { eventName: 'OnClick', category: 'Action', boundHandler: 'handleSave' },
  { eventName: 'OnResize', category: 'Layout', boundHandler: '' },
];

describe('EventSignalBindingGrid', () => {
  it('binds handlers via dropdown and triggers scaffold callback', () => {
    const onBindChange = vi.fn();
    const onScaffoldHandler = vi.fn();

    render(
      <EventSignalBindingGrid
        bindings={BINDINGS}
        availableHandlers={['handleSave', 'handleLayoutResize']}
        onBindChange={onBindChange}
        onScaffoldHandler={onScaffoldHandler}
      />
    );

    fireEvent.change(screen.getByLabelText('OnResize handler'), {
      target: { value: 'handleLayoutResize' },
    });
    expect(onBindChange).toHaveBeenCalledWith('OnResize', 'handleLayoutResize');

    fireEvent.click(screen.getAllByRole('button', { name: 'Scaffold' })[0]!);
    expect(onScaffoldHandler).toHaveBeenCalledWith('OnClick');
  });
});
