import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { VisualDesignSurface } from './VisualDesignSurface';

const NODES = [
  { id: 'n1', label: 'HeaderBar', x: 16, y: 16, width: 160, height: 36 },
  { id: 'n2', label: 'SubmitBtn', x: 16, y: 72, width: 110, height: 34 },
];

describe('VisualDesignSurface', () => {
  it('renders 8-point resize adorners, smart snap-lines, and supports multi-select Shift+click', () => {
    const onSelectionChange = vi.fn();
    const { container } = render(
      <VisualDesignSurface nodes={NODES} onSelectionChange={onSelectionChange} />
    );

    expect(container.querySelectorAll('[data-resize-handle]')).toHaveLength(8);
    expect(container.querySelector('[data-snap-axis="x"]')).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'SubmitBtn' }), { shiftKey: true });
    expect(onSelectionChange).toHaveBeenCalledWith(['n1', 'n2']);
  });
});
