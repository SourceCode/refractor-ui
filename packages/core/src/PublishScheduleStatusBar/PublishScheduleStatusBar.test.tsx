import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PublishScheduleStatusBar } from './PublishScheduleStatusBar';

describe('PublishScheduleStatusBar', () => {
  it('handles undo, restore, save draft, schedule, and push live transitions', () => {
    const onUndo = vi.fn();
    const onRestoreVersion = vi.fn();
    const onSaveDraft = vi.fn();
    const onSchedulePublish = vi.fn();
    const onPushLive = vi.fn();

    render(
      <PublishScheduleStatusBar
        canUndo
        canRedo={false}
        onUndo={onUndo}
        onRestoreVersion={onRestoreVersion}
        onSaveDraft={onSaveDraft}
        onSchedulePublish={onSchedulePublish}
        onPushLive={onPushLive}
      />
    );

    expect(screen.getByRole('button', { name: 'Redo' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Restore version' }));
    fireEvent.click(screen.getByRole('button', { name: 'Schedule' }));
    expect(screen.getByRole('status')).toHaveTextContent('scheduled');

    fireEvent.click(screen.getByRole('button', { name: 'Push Live' }));
    expect(screen.getByRole('status')).toHaveTextContent('live');

    fireEvent.click(screen.getByRole('button', { name: 'Save Draft' }));
    expect(screen.getByRole('status')).toHaveTextContent('draft');

    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(onRestoreVersion).toHaveBeenCalledTimes(1);
    expect(onSchedulePublish).toHaveBeenCalledTimes(1);
    expect(onPushLive).toHaveBeenCalledTimes(1);
    expect(onSaveDraft).toHaveBeenCalledTimes(1);
  });
});
