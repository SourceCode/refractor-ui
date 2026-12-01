import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { StrokeDashEndpointConfigurator } from './index';

describe('StrokeDashEndpointConfigurator', () => {
  it('updates weight, dash pattern, cap, join, and independent arrowheads', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<StrokeDashEndpointConfigurator ref={ref} onChange={onChange} data-testid="sdec-root" />);

    expect(ref.current).toBe(screen.getByTestId('sdec-root'));
    expect(StrokeDashEndpointConfigurator.displayName).toBe('StrokeDashEndpointConfigurator');
    expect(screen.getByRole('img', { name: 'Live stroke preview' })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Stroke line weight'), { target: { value: '6' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ weight: 6 }));

    fireEvent.change(screen.getByLabelText('Custom dash and gap pattern'), { target: { value: '12, 4, 2, 4' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ dashPattern: '12, 4, 2, 4' }));

    const capGroup = screen.getByRole('group', { name: 'Stroke cap style' });
    fireEvent.click(within(capGroup).getByRole('button', { name: 'square' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ cap: 'square' }));

    const joinGroup = screen.getByRole('group', { name: 'Stroke corner join' });
    fireEvent.click(within(joinGroup).getByRole('button', { name: 'bevel' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ join: 'bevel' }));

    fireEvent.change(screen.getByLabelText('Start arrowhead'), { target: { value: 'diamond' } });
    fireEvent.change(screen.getByLabelText('End arrowhead'), { target: { value: 'bar' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ startArrow: 'diamond', endArrow: 'bar' }));
  });
});
