import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { WorkspaceLayoutSwitcher } from './index';

describe('WorkspaceLayoutSwitcher', () => {
  it('switches workspace presets, updates active panels/shortcuts, and supports Save Custom and Reset Layout', () => {
    const ref = createRef<HTMLDivElement>();
    const onPresetChange = vi.fn();
    const onSaveCustom = vi.fn();
    const onResetLayout = vi.fn();

    render(
      <WorkspaceLayoutSwitcher
        ref={ref}
        onPresetChange={onPresetChange}
        onSaveCustom={onSaveCustom}
        onResetLayout={onResetLayout}
        data-testid="wls-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('wls-root'));
    expect(WorkspaceLayoutSwitcher.displayName).toBe('WorkspaceLayoutSwitcher');
    expect(screen.getByText('Standard Studio')).toBeInTheDocument();

    const select = screen.getByLabelText('Workspace layout preset');
    fireEvent.change(select, { target: { value: 'Motion' } });
    expect(onPresetChange).toHaveBeenCalledWith('Motion');
    expect(screen.getByText('NLE Timeline')).toBeInTheDocument();
    expect(screen.getByText('Timeline, Keyframes, Effects, Audio')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Save Custom/i }));
    expect(onSaveCustom).toHaveBeenCalledWith(expect.objectContaining({ id: 'Custom' }));
    expect(screen.getByRole('status')).toHaveTextContent('Saved as Custom');

    fireEvent.click(screen.getByRole('button', { name: /Reset Layout/i }));
    expect(onResetLayout).toHaveBeenCalledWith('Custom');
    expect(screen.getByRole('status')).toHaveTextContent('Reset Custom');
  });
});
