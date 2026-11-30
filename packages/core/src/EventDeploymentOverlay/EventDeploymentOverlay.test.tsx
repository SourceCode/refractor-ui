import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { EventDeploymentOverlay } from './index';

describe('EventDeploymentOverlay', () => {
  it('toggles vertical chart marker projection', () => {
    const ref = createRef<HTMLDivElement>();
    const onToggleMarkers = vi.fn();
    render(<EventDeploymentOverlay ref={ref} onToggleMarkers={onToggleMarkers} data-testid="edo-root" />);

    expect(ref.current).toBe(screen.getByTestId('edo-root'));
    const btn = screen.getByRole('button', { name: /Project Markers ON/i });
    fireEvent.click(btn);
    expect(onToggleMarkers).toHaveBeenCalledWith(false);
    expect(screen.getByRole('button', { name: /Project Markers OFF/i })).toHaveAttribute('aria-pressed', 'false');
  });
});
