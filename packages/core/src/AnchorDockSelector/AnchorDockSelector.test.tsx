import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AnchorDockSelector } from './AnchorDockSelector';

describe('AnchorDockSelector', () => {
  it('toggles anchor arms and switches dock mode', () => {
    const onAnchorsChange = vi.fn();
    const onDockChange = vi.fn();
    render(
      <AnchorDockSelector
        anchors={['top', 'left']}
        onAnchorsChange={onAnchorsChange}
        dock="none"
        onDockChange={onDockChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Anchor right' }));
    expect(onAnchorsChange).toHaveBeenCalledWith(['top', 'left', 'right']);

    fireEvent.click(screen.getByRole('button', { name: 'Anchor top' }));
    expect(onAnchorsChange).toHaveBeenCalledWith(['left']);

    fireEvent.click(screen.getByRole('button', { name: 'fill' }));
    expect(onDockChange).toHaveBeenCalledWith('fill');
  });
});
