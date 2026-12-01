import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { OnionSkinningGhostControl } from './index';

describe('OnionSkinningGhostControl', () => {
  it('renders ghost overlays, updates sliders, and toggles visibility', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();

    const { container } = render(
      <OnionSkinningGhostControl ref={ref} data-testid="osgc-root" onChange={onChange} />
    );

    expect(ref.current).toBe(screen.getByTestId('osgc-root'));
    expect(OnionSkinningGhostControl.displayName).toBe('OnionSkinningGhostControl');

    expect(container.querySelectorAll('[data-ghost="prev"]').length).toBe(2);
    expect(container.querySelectorAll('[data-ghost="next"]').length).toBe(2);

    fireEvent.change(screen.getByLabelText('Previous frame range'), { target: { value: '4' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ prevRange: 4 }));
    expect(container.querySelectorAll('[data-ghost="prev"]').length).toBe(4);

    fireEvent.change(screen.getByLabelText('Next frame range'), { target: { value: '3' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ nextRange: 3 }));
    expect(container.querySelectorAll('[data-ghost="next"]').length).toBe(3);

    fireEvent.change(screen.getByLabelText('Falloff opacity'), { target: { value: '80' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ falloffOpacity: 80 }));

    fireEvent.click(screen.getByRole('button', { name: 'Toggle onion skinning' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ enabled: false }));
    expect(container.querySelectorAll('[data-ghost="prev"]').length).toBe(0);
  });

  it('collapses and expands the settings panel', () => {
    render(<OnionSkinningGhostControl defaultOpen={false} />);
    expect(screen.queryByLabelText('Falloff opacity')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Expand onion skin settings' }));
    expect(screen.getByLabelText('Falloff opacity')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Collapse onion skin settings' }));
    expect(screen.queryByLabelText('Falloff opacity')).toBeNull();
  });
});
