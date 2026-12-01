import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HotspotStateLayerManager } from './index';

describe('HotspotStateLayerManager', () => {
  it('toggles layer visibility, adds/edits/removes hotspots, and executes interactive test triggers', () => {
    const ref = createRef<HTMLDivElement>();
    const onLayersChange = vi.fn();
    const onHotspotsChange = vi.fn();
    const onTriggerHotspot = vi.fn();

    render(
      <HotspotStateLayerManager
        ref={ref}
        onLayersChange={onLayersChange}
        onHotspotsChange={onHotspotsChange}
        onTriggerHotspot={onTriggerHotspot}
        data-testid="hslm-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('hslm-root'));
    expect(HotspotStateLayerManager.displayName).toBe('HotspotStateLayerManager');
    expect(screen.getByText('2/3 visible')).toBeInTheDocument();

    // Test toggle-layer hotspot -> makes layer-alerts visible (3/3)
    fireEvent.click(screen.getByRole('button', { name: 'Test hotspot API Gateway' }));
    expect(onTriggerHotspot).toHaveBeenCalledWith(expect.objectContaining({ id: 'hs-1', action: 'toggle-layer' }));
    expect(screen.getByText('3/3 visible')).toBeInTheDocument();

    // Manually hide Base Architecture -> 2/3
    fireEvent.click(screen.getByRole('button', { name: 'Hide layer Base Architecture' }));
    expect(screen.getByText('2/3 visible')).toBeInTheDocument();

    // Add a hotspot (defaults to show-layer on layer-base) and test it -> 3/3
    fireEvent.click(screen.getByRole('button', { name: 'Add Hotspot' }));
    expect(onHotspotsChange).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Test hotspot Shape 3' }));
    expect(screen.getByText('3/3 visible')).toBeInTheDocument();

    // Switch hotspot 3 to hide-layer and test -> 2/3
    fireEvent.change(screen.getByLabelText('Hotspot 3 action'), { target: { value: 'hide-layer' } });
    fireEvent.change(screen.getByLabelText('Hotspot 3 target layer'), { target: { value: 'layer-notes' } });
    fireEvent.click(screen.getByRole('button', { name: 'Test hotspot Shape 3' }));
    expect(screen.getByText('2/3 visible')).toBeInTheDocument();

    // Edit external-link URL and test
    fireEvent.change(screen.getByLabelText('Hotspot 2 target URL'), { target: { value: 'https://status.example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Test hotspot Runbook Badge' }));
    expect(screen.getByRole('status')).toHaveTextContent('https://status.example.com');

    // Remove hotspot 3
    fireEvent.click(screen.getByRole('button', { name: 'Remove hotspot Shape 3' }));
    expect(screen.queryByRole('button', { name: 'Test hotspot Shape 3' })).not.toBeInTheDocument();
  });
});
