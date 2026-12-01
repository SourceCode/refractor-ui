import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SelectiveColorChannelMixer } from './index';

describe('SelectiveColorChannelMixer', () => {
  it('switches color families, toggles CMYK/RGB and monochrome, and adjusts channel percentages', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    render(<SelectiveColorChannelMixer ref={ref} onChange={onChange} data-testid="sccm-root" />);

    expect(ref.current).toBe(screen.getByTestId('sccm-root'));
    expect(SelectiveColorChannelMixer.displayName).toBe('SelectiveColorChannelMixer');

    fireEvent.change(screen.getByLabelText('Color family'), { target: { value: 'Neutrals' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ family: 'Neutrals' }));

    fireEvent.change(screen.getByLabelText('Cyan percentage'), { target: { value: '-20' } });
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ channels: expect.objectContaining({ cyan: -20 }) })
    );

    fireEvent.click(screen.getByRole('button', { name: 'RGB' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ mode: 'RGB' }));

    fireEvent.change(screen.getByLabelText('Red percentage'), { target: { value: '35' } });
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ channels: expect.objectContaining({ red: 35 }) })
    );

    fireEvent.click(screen.getByLabelText('Monochrome mix'));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ monochrome: true }));

    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ channels: expect.objectContaining({ cyan: 0, red: 0 }) })
    );
  });
});
