import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SitePageTreeManager } from './SitePageTreeManager';

describe('SitePageTreeManager', () => {
  it('selects pages, assigns homepage, opens settings, and triggers add page', () => {
    const onSelectPage = vi.fn();
    const onSetHomepage = vi.fn();
    const onOpenPageSettings = vi.fn();
    const onAddPage = vi.fn();

    render(
      <SitePageTreeManager
        onSelectPage={onSelectPage}
        onSetHomepage={onSetHomepage}
        onOpenPageSettings={onOpenPageSettings}
        onAddPage={onAddPage}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Pricing' }));
    expect(onSelectPage).toHaveBeenCalledWith('pricing');

    fireEvent.click(screen.getByRole('button', { name: 'Set Pricing as homepage' }));
    expect(onSetHomepage).toHaveBeenCalledWith('pricing');

    fireEvent.click(screen.getByRole('button', { name: 'Settings for Q4 Launch Promo' }));
    expect(onOpenPageSettings).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'landing-draft', isDraft: true })
    );

    fireEvent.click(screen.getByRole('button', { name: 'Add main navigation page' }));
    expect(onAddPage).toHaveBeenCalledWith('main-nav');

    fireEvent.click(screen.getByRole('button', { name: 'Add unlinked page' }));
    expect(onAddPage).toHaveBeenCalledWith('unlinked');
  });
});
