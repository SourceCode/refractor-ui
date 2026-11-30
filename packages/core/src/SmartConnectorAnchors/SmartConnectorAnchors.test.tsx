import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { SmartConnectorAnchors, type AnchorSide, type ConnectorRouteStyle } from './index';

describe('SmartConnectorAnchors', () => {
  it('switches route styles, clicks anchor dots, edits midpoint label (IME-safe), and forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    const onRouteStyleChange = vi.fn<(s: ConnectorRouteStyle) => void>();
    const onAnchorClick = vi.fn<(n: 'source' | 'target', s: AnchorSide) => void>();
    const onLabelChange = vi.fn<(l: string) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { SmartConnectorAnchors: { className: 'theme-connector' } } }}
      >
        <SmartConnectorAnchors
          ref={ref}
          onRouteStyleChange={onRouteStyleChange}
          onAnchorClick={onAnchorClick}
          onLabelChange={onLabelChange}
          data-testid="connector-root"
        />
      </PrismThemeProvider>
    );

    expect(SmartConnectorAnchors.displayName).toBe('SmartConnectorAnchors');
    expect(ref.current).toBe(screen.getByTestId('connector-root'));
    expect(screen.getByTestId('connector-root')).toHaveClass('refractor-smart-connector-anchors', 'theme-connector');

    fireEvent.click(screen.getByRole('radio', { name: 'Straight' }));
    expect(onRouteStyleChange).toHaveBeenLastCalledWith('straight');

    fireEvent.click(screen.getByRole('radio', { name: 'Elbow' }));
    expect(onRouteStyleChange).toHaveBeenLastCalledWith('elbow');

    fireEvent.click(screen.getByRole('button', { name: 'Payment Service left anchor' }));
    expect(onAnchorClick).toHaveBeenCalledWith('target', 'left');

    fireEvent.click(screen.getByRole('button', { name: 'Edit connector label' }));
    const input = screen.getByLabelText('Connector midpoint label');
    fireEvent.change(input, { target: { value: 'Async Queue' } });
    expect(onLabelChange).toHaveBeenCalledWith('Async Queue');

    const composingEnter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
    Object.defineProperty(composingEnter, 'isComposing', { value: true });
    fireEvent(input, composingEnter);
    expect(screen.getByLabelText('Connector midpoint label')).toBeInTheDocument();

    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.queryByLabelText('Connector midpoint label')).toBeNull();
  });
});
