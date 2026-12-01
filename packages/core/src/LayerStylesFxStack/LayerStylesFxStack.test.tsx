import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LayerStylesFxStack } from './index';

describe('LayerStylesFxStack', () => {
  it('toggles layer effects and updates angle, opacity, and blend mode for the selected effect', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<LayerStylesFxStack ref={ref} onChange={onChange} data-testid="lsfs-root" />);

    expect(ref.current).toBe(screen.getByTestId('lsfs-root'));
    expect(LayerStylesFxStack.displayName).toBe('LayerStylesFxStack');
    expect(screen.getByText('2 / 6 active')).toBeInTheDocument();

    const outerGlowCheckbox = screen.getByLabelText('Enable Outer Glow');
    fireEvent.click(outerGlowCheckbox);
    expect(screen.getByText('3 / 6 active')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Effect angle'), { target: { value: '180' } });
    fireEvent.change(screen.getByLabelText('Effect opacity'), { target: { value: '90' } });
    fireEvent.change(screen.getByLabelText('Effect blend mode'), { target: { value: 'overlay' } });

    const lastCall = onChange.mock.calls[onChange.mock.calls.length - 1]?.[0];
    const outerGlow = lastCall.find((fx: { id: string }) => fx.id === 'outer-glow');
    expect(outerGlow).toEqual(
      expect.objectContaining({ enabled: true, angle: 180, opacity: 90, blendMode: 'overlay' })
    );

    fireEvent.click(screen.getByRole('button', { name: 'Inspect Drop Shadow' }));
    expect(screen.getByLabelText('Drop Shadow parameters')).toBeInTheDocument();
  });
});
