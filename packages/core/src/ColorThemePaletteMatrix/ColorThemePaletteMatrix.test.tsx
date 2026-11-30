import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ColorThemePaletteMatrix } from './ColorThemePaletteMatrix';

describe('ColorThemePaletteMatrix', () => {
  it('selects core swatches and assigns coordinated section themes', () => {
    const onAssignTheme = vi.fn();
    const onSelectSwatch = vi.fn();

    render(
      <ColorThemePaletteMatrix
        onAssignTheme={onAssignTheme}
        onSelectSwatch={onSelectSwatch}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Palette swatch Accent' }));
    expect(onSelectSwatch).toHaveBeenCalledWith(expect.objectContaining({ id: 'accent' }));

    fireEvent.click(screen.getByRole('button', { name: 'Bright Accent' }));
    expect(onAssignTheme).toHaveBeenCalledWith('bright');
    expect(screen.getByText('Active: bright')).toBeInTheDocument();
  });
});
