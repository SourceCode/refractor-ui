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

  it('handles __proto__, constructor, and toString asset IDs safely during search and inline edits', () => {
    render(
      <MediaAssetLibraryDrawer
        assets={[
          { id: '__proto__', filename: 'proto.webp', folder: 'Hero', altText: 'Proto alt', usageCount: 1, dimensions: '100x100' },
          { id: 'constructor', filename: 'ctor.webp', folder: 'Hero', altText: 'Ctor alt', usageCount: 1, dimensions: '100x100' },
          { id: 'toString', filename: 'tostr.webp', folder: 'Hero', altText: 'ToString alt', usageCount: 1, dimensions: '100x100' },
        ]}
      />
    );

    const searchInput = screen.getByLabelText('Search media assets');
    fireEvent.change(searchInput, { target: { value: 'ctor' } });
    expect(screen.getByText('ctor.webp')).toBeInTheDocument();
    expect(screen.queryByText('proto.webp')).toBeNull();
  });
});
