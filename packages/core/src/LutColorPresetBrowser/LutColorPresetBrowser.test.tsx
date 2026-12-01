import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LutColorPresetBrowser } from './index';

describe('LutColorPresetBrowser', () => {
  it('selects .cube LUT preset cards and adjusts blend intensity', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    render(<LutColorPresetBrowser ref={ref} onChange={onChange} data-testid="lcpb-root" />);

    expect(ref.current).toBe(screen.getByTestId('lcpb-root'));
    expect(LutColorPresetBrowser.displayName).toBe('LutColorPresetBrowser');

    const noirCard = screen.getByRole('option', { name: /Noir Silver Gelatin/i });
    fireEvent.click(noirCard);
    expect(onChange).toHaveBeenCalledWith({ presetId: 'noir-silver', intensity: 75 });
    expect(noirCard).toHaveAttribute('aria-selected', 'true');

    fireEvent.change(screen.getByLabelText('LUT intensity'), { target: { value: '45' } });
    expect(onChange).toHaveBeenCalledWith({ presetId: 'noir-silver', intensity: 45 });

    fireEvent.click(screen.getByRole('button', { name: 'Reset intensity to 100%' }));
    expect(onChange).toHaveBeenLastCalledWith({ presetId: 'noir-silver', intensity: 100 });
  });
});
