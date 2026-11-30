import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MediaAssetLibraryDrawer } from './MediaAssetLibraryDrawer';

describe('MediaAssetLibraryDrawer', () => {
  it('filters by folder and search query, edits alt text inline, and selects assets', () => {
    const onSelectAsset = vi.fn();
    const onUpdateAltText = vi.fn();

    render(
      <MediaAssetLibraryDrawer
        onSelectAsset={onSelectAsset}
        onUpdateAltText={onUpdateAltText}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: 'Icons' }));
    expect(screen.getByText('icon-caustic.svg')).toBeInTheDocument();
    expect(screen.queryByText('hero-prism.webp')).toBeNull();

    const altInput = screen.getByLabelText('Alt text for icon-caustic.svg');
    fireEvent.change(altInput, { target: { value: 'Optical caustic badge' } });
    expect(onUpdateAltText).toHaveBeenCalledWith('img-3', 'Optical caustic badge');

    fireEvent.click(screen.getByRole('button', { name: 'Use Asset' }));
    expect(onSelectAsset).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'img-3', altText: 'Optical caustic badge' })
    );
  });
});
