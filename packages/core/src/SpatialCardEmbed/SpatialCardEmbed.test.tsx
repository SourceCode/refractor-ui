import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { SpatialCardEmbed } from './index';

describe('SpatialCardEmbed', () => {
  it('renders scrollable body, toggles side peek, and forwards ref/override', () => {
    const ref = createRef<HTMLDivElement>();
    const onSidePeekChange = vi.fn<(open: boolean) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { SpatialCardEmbed: { className: 'theme-spatial-card' } } }}
      >
        <SpatialCardEmbed ref={ref} onSidePeekChange={onSidePeekChange} data-testid="card-root" />
      </PrismThemeProvider>
    );

    expect(SpatialCardEmbed.displayName).toBe('SpatialCardEmbed');
    expect(ref.current).toBe(screen.getByTestId('card-root'));
    expect(screen.getByTestId('card-root')).toHaveClass('refractor-spatial-card-embed', 'theme-spatial-card');
    expect(screen.getByTestId('spatial-card-scroll-body')).toBeInTheDocument();
    expect(screen.queryByTestId('spatial-card-peek-drawer')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Expand in side peek' }));
    expect(onSidePeekChange).toHaveBeenCalledWith(true);
    expect(screen.getByTestId('spatial-card-peek-drawer')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close side peek' }));
    expect(onSidePeekChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByTestId('spatial-card-peek-drawer')).toBeNull();
  });

  it('escapes adversarial XSS titles', () => {
    const xss = '<script>alert("xss")</script>';
    render(<SpatialCardEmbed title={xss} />);
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByRole('heading', { name: xss })).toBeInTheDocument();
  });
});
