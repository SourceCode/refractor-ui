import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ActionsMacroRecorderPanel } from './index';

describe('ActionsMacroRecorderPanel', () => {
  it('records, plays with modal pause, stops, toggles steps, adds via IME-safe Enter, and removes steps', () => {
    const ref = createRef<HTMLDivElement>();
    const onStepsChange = vi.fn();
    const onRunMacro = vi.fn();
    const onRecordToggle = vi.fn();

    render(
      <ActionsMacroRecorderPanel
        ref={ref}
        data-testid="amrp-root"
        onStepsChange={onStepsChange}
        onRunMacro={onRunMacro}
        onRecordToggle={onRecordToggle}
      />
    );

    expect(ref.current).toBe(screen.getByTestId('amrp-root'));
    expect(ActionsMacroRecorderPanel.displayName).toBe('ActionsMacroRecorderPanel');

    fireEvent.click(screen.getByRole('button', { name: 'Record macro' }));
    expect(onRecordToggle).toHaveBeenCalledWith(true);
    expect(screen.getByText('Recording')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Play macro' }));
    expect(onRecordToggle).toHaveBeenCalledWith(false);
    expect(onRunMacro).toHaveBeenCalledTimes(1);
    expect(screen.getByText('completed')).toBeTruthy();
    expect(screen.getByText('paused')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Stop macro' }));
    expect(screen.getByText('Ready')).toBeTruthy();

    const enableCheckbox = screen.getByLabelText('Enable step Resize Canvas (2048px)');
    fireEvent.click(enableCheckbox);
    expect((enableCheckbox as HTMLInputElement).checked).toBe(false);

    const modalPauseBtn = screen.getByRole('button', {
      name: 'Toggle modal pause for Auto Contrast & Vibrance',
    });
    fireEvent.click(modalPauseBtn);
    expect(modalPauseBtn.getAttribute('aria-pressed')).toBe('false');

    const input = screen.getByLabelText('New macro step name');
    fireEvent.change(input, { target: { value: 'Sharpen Unsharp Mask' } });
    fireEvent.change(screen.getByLabelText('New step category'), {
      target: { value: 'adjustment' },
    });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('Sharpen Unsharp Mask')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Remove step Sharpen Unsharp Mask' }));
    expect(screen.queryByText('Sharpen Unsharp Mask')).toBeNull();
  });
});
