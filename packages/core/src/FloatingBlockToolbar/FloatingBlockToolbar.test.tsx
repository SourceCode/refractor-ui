import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FloatingBlockToolbar } from './FloatingBlockToolbar';

describe('FloatingBlockToolbar', () => {
  it('toggles alignment, fit/fill sizing, and triggers layer/action callbacks', () => {
    const onAlignChange = vi.fn();
    const onSizingChange = vi.fn();
    const onBringForward = vi.fn();
    const onSendBackward = vi.fn();
    const onDuplicate = vi.fn();
    const onDelete = vi.fn();

    render(
      <FloatingBlockToolbar
        blockLabel="Headline"
        onAlignChange={onAlignChange}
        onSizingChange={onSizingChange}
        onBringForward={onBringForward}
        onSendBackward={onSendBackward}
        onDuplicate={onDuplicate}
        onDelete={onDelete}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Align center' }));
    expect(onAlignChange).toHaveBeenCalledWith('center');
    fireEvent.click(screen.getByRole('button', { name: 'Align right' }));
    expect(onAlignChange).toHaveBeenCalledWith('right');

    fireEvent.click(screen.getByRole('button', { name: 'Fill' }));
    expect(onSizingChange).toHaveBeenCalledWith('fill');

    fireEvent.click(screen.getByRole('button', { name: 'Bring forward' }));
    fireEvent.click(screen.getByRole('button', { name: 'Send backward' }));
    fireEvent.click(screen.getByRole('button', { name: 'Duplicate block' }));
    fireEvent.click(screen.getByRole('button', { name: 'Delete block' }));

    expect(onBringForward).toHaveBeenCalledTimes(1);
    expect(onSendBackward).toHaveBeenCalledTimes(1);
    expect(onDuplicate).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
