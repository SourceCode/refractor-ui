import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SectionWrapperActionBar } from './SectionWrapperActionBar';

describe('SectionWrapperActionBar', () => {
  it('triggers reorder, duplicate, reusable, settings, delete, and height preset callbacks', () => {
    const onMoveUp = vi.fn();
    const onMoveDown = vi.fn();
    const onDuplicate = vi.fn();
    const onSaveReusable = vi.fn();
    const onOpenSettings = vi.fn();
    const onDelete = vi.fn();
    const onSectionHeightChange = vi.fn();

    render(
      <SectionWrapperActionBar
        sectionTitle="Features Band"
        onMoveUp={onMoveUp}
        onMoveDown={onMoveDown}
        onDuplicate={onDuplicate}
        onSaveReusable={onSaveReusable}
        onOpenSettings={onOpenSettings}
        onDelete={onDelete}
        onSectionHeightChange={onSectionHeightChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'L' }));
    expect(onSectionHeightChange).toHaveBeenCalledWith('L');
    expect(screen.getByTestId('section-wrapper-body')).toHaveClass('min-h-[200px]');

    fireEvent.click(screen.getByRole('button', { name: 'Move section up' }));
    fireEvent.click(screen.getByRole('button', { name: 'Move section down' }));
    fireEvent.click(screen.getByRole('button', { name: 'Duplicate section' }));
    fireEvent.click(screen.getByRole('button', { name: 'Save reusable section' }));
    fireEvent.click(screen.getByRole('button', { name: 'Section settings' }));
    fireEvent.click(screen.getByRole('button', { name: 'Delete section' }));

    expect(onMoveUp).toHaveBeenCalledTimes(1);
    expect(onMoveDown).toHaveBeenCalledTimes(1);
    expect(onDuplicate).toHaveBeenCalledTimes(1);
    expect(onSaveReusable).toHaveBeenCalledTimes(1);
    expect(onOpenSettings).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it('disables move buttons when at boundaries', () => {
    render(<SectionWrapperActionBar canMoveUp={false} canMoveDown={false} />);
    expect(screen.getByRole('button', { name: 'Move section up' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Move section down' })).toBeDisabled();
  });
});
