import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TemplateVariableBar } from './index';

describe('TemplateVariableBar', () => {
  it('updates variable values and resets back to defaults', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<TemplateVariableBar ref={ref} onChange={onChange} data-testid="tvb-root" />);

    expect(ref.current).toBe(screen.getByTestId('tvb-root'));
    expect(TemplateVariableBar.displayName).toBe('TemplateVariableBar');

    const envSelect = screen.getByLabelText('Template variable env');
    fireEvent.change(envSelect, { target: { value: 'staging' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ env: 'staging' }));

    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ env: 'prod' }));
  });
});
