import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ForegroundBackgroundColorWell } from './index';

describe('ForegroundBackgroundColorWell', () => {
  it('selects active swatch, swaps foreground/background, and resets to black/white', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    render(
      <ForegroundBackgroundColorWell
        ref={ref}
        defaultValue={{ foreground: 'rose', background: 'cyan', activeSlot: 'foreground' }}
        onChange={onChange}
        data-testid="fbcw-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('fbcw-root'));
    expect(ForegroundBackgroundColorWell.displayName).toBe('ForegroundBackgroundColorWell');

    fireEvent.click(screen.getByRole('button', { name: 'Background color: cyan' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ activeSlot: 'background' }));

    fireEvent.click(screen.getByRole('button', { name: 'Swap foreground and background colors' }));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ foreground: 'cyan', background: 'rose' })
    );

    fireEvent.click(screen.getByRole('button', { name: 'Reset to black and white' }));
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ foreground: 'black', background: 'white' })
    );
  });
});
