import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SectionTemplateCatalog } from './SectionTemplateCatalog';

describe('SectionTemplateCatalog', () => {
  it('filters templates by category and invokes onSelectTemplate on Insert', () => {
    const onSelectTemplate = vi.fn();
    render(<SectionTemplateCatalog onSelectTemplate={onSelectTemplate} />);

    expect(screen.getByText('7 templates')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Pricing' }));
    expect(screen.getByText('1 templates')).toBeInTheDocument();
    expect(screen.getByText('3-Tier SaaS Pricing')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Insert' }));
    expect(onSelectTemplate).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'price-tiers', category: 'Pricing' })
    );
  });
});
