import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LineRoutingJumpStyleBar } from './index';

describe('LineRoutingJumpStyleBar', () => {
  it('switches routing modes, jump styles, and magnetic port snapping', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<LineRoutingJumpStyleBar ref={ref} onChange={onChange} data-testid="lrjsb-root" />);

    expect(ref.current).toBe(screen.getByTestId('lrjsb-root'));
    expect(LineRoutingJumpStyleBar.displayName).toBe('LineRoutingJumpStyleBar');

    fireEvent.click(screen.getByRole('button', { name: 'Straight' }));
    expect(onChange).toHaveBeenLastCalledWith({ routing: 'straight', jumpStyle: 'arc', magneticSnap: true });

    fireEvent.click(screen.getByRole('button', { name: 'Curved' }));
    fireEvent.click(screen.getByRole('button', { name: 'Gap Jump' }));
    fireEvent.click(screen.getByRole('button', { name: 'Magnetic Ports' }));
    expect(onChange).toHaveBeenLastCalledWith({ routing: 'curved', jumpStyle: 'gap', magneticSnap: false });
  });

  it('respects disabled prop', () => {
    render(<LineRoutingJumpStyleBar disabled />);
    expect(screen.getByRole('button', { name: 'Orthogonal' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Magnetic Ports' })).toBeDisabled();
  });
});
