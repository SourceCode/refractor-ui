import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SelectMaskEdgeRefinement } from './index';

describe('SelectMaskEdgeRefinement', () => {
  it('switches view modes, adjusts refinement sliders, inverts, and resets', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    const onInvert = vi.fn();
    const onReset = vi.fn();
    render(
      <SelectMaskEdgeRefinement
        ref={ref}
        onChange={onChange}
        onInvert={onInvert}
        onReset={onReset}
        data-testid="smer-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('smer-root'));
    expect(SelectMaskEdgeRefinement.displayName).toBe('SelectMaskEdgeRefinement');

    const rubylithBtn = screen.getByRole('button', { name: 'Rubylith Red' });
    fireEvent.click(rubylithBtn);
    expect(rubylithBtn).toHaveAttribute('aria-pressed', 'true');
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ viewMode: 'rubylith-red' }));

    fireEvent.change(screen.getByLabelText('Edge Detection'), { target: { value: '24' } });
    fireEvent.change(screen.getByLabelText('Shift Edge'), { target: { value: '18' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ edgeDetection: 24, shiftEdge: 18 }));
    expect(screen.getByText('+18%')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Invert Mask' }));
    expect(onInvert).toHaveBeenCalledWith(true);
    expect(screen.getByText('Inverted')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(onReset).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ viewMode: 'onion-skin', edgeDetection: 8, inverted: false })
    );
  });
});
