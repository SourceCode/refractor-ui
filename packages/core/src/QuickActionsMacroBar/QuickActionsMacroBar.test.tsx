import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { QuickActionsMacroBar } from './index';

describe('QuickActionsMacroBar', () => {
  it('shows live hover preview descriptions and reports last-run status', () => {
    const ref = createRef<HTMLDivElement>();
    const onRunMacro = vi.fn();

    render(<QuickActionsMacroBar ref={ref} onRunMacro={onRunMacro} data-testid="qamb-root" />);

    expect(ref.current).toBe(screen.getByTestId('qamb-root'));
    expect(QuickActionsMacroBar.displayName).toBe('QuickActionsMacroBar');

    const straightenBtn = screen.getByRole('button', { name: 'Straighten' });
    fireEvent.mouseEnter(straightenBtn);
    expect(screen.getByText(/Detects horizon tilt/i)).toBeInTheDocument();

    fireEvent.mouseLeave(straightenBtn);
    expect(screen.getByText(/Hover or focus a macro action/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Auto-Tone' }));
    expect(onRunMacro).toHaveBeenCalledWith('auto-tone');
    expect(screen.getByRole('status')).toHaveTextContent('Ran Auto-Tone (#1)');

    fireEvent.click(screen.getByRole('button', { name: 'Clean Up Diagram' }));
    expect(onRunMacro).toHaveBeenCalledWith('clean-up-diagram');
    expect(screen.getByRole('status')).toHaveTextContent('Ran Clean Up Diagram (#2)');
  });
});
