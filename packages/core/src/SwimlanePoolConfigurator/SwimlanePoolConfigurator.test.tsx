import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SwimlanePoolConfigurator } from './index';

describe('SwimlanePoolConfigurator', () => {
  it('toggles orientation and magnetize, updates tones, adds, reorders, and removes lanes', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<SwimlanePoolConfigurator ref={ref} onChange={onChange} data-testid="spc-root" />);

    expect(ref.current).toBe(screen.getByTestId('spc-root'));
    expect(SwimlanePoolConfigurator.displayName).toBe('SwimlanePoolConfigurator');

    fireEvent.click(screen.getByRole('button', { name: 'Vertical' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ orientation: 'vertical' }));

    fireEvent.click(screen.getByRole('button', { name: 'Magnetize' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ magnetize: false }));

    fireEvent.click(screen.getByRole('button', { name: 'Header tone warning' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ headerTone: 'warning' }));

    fireEvent.click(screen.getByRole('button', { name: 'Add Lane' }));
    expect(screen.getByText('4 lanes')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Tone for Customer'), { target: { value: 'error' } });
    fireEvent.click(screen.getByRole('button', { name: 'Move Customer down' }));
    const lastState = onChange.mock.calls[onChange.mock.calls.length - 1]?.[0];
    expect(lastState.lanes[1].label).toBe('Customer');
    expect(lastState.lanes[1].tone).toBe('error');

    fireEvent.click(screen.getByRole('button', { name: 'Move Customer up' }));
    fireEvent.click(screen.getByRole('button', { name: 'Remove Billing' }));
    expect(screen.getByText('3 lanes')).toBeInTheDocument();
  });
});
