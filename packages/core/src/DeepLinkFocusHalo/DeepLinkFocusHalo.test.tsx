import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { DeepLinkFocusHalo } from './index';

describe('DeepLinkFocusHalo', () => {
  it('renders pulsing halo, dismisses and re-pings, and forwards ref/override', () => {
    const ref = createRef<HTMLDivElement>();
    const onActiveChange = vi.fn<(a: boolean) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { DeepLinkFocusHalo: { className: 'theme-focus-halo' } } }}
      >
        <DeepLinkFocusHalo ref={ref} onActiveChange={onActiveChange} data-testid="halo-root">
          <span>Target Widget</span>
        </DeepLinkFocusHalo>
      </PrismThemeProvider>
    );

    expect(DeepLinkFocusHalo.displayName).toBe('DeepLinkFocusHalo');
    expect(ref.current).toBe(screen.getByTestId('halo-root'));
    expect(screen.getByTestId('halo-root')).toHaveClass('refractor-deep-link-focus-halo', 'theme-focus-halo');
    expect(screen.getByTestId('deep-link-halo-ring')).toBeInTheDocument();
    expect(screen.getByText('Target Widget')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss focus halo' }));
    expect(onActiveChange).toHaveBeenCalledWith(false);
    expect(screen.queryByTestId('deep-link-halo-ring')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Ping deep link halo' }));
    expect(onActiveChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByTestId('deep-link-halo-ring')).toBeInTheDocument();
  });

  it('renders safely with adversarial targetLabel', () => {
    const xss = '<script>window.__xss=1</script>';
    render(<DeepLinkFocusHalo targetLabel={xss} />);
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(xss)).toBeInTheDocument();
  });
});
