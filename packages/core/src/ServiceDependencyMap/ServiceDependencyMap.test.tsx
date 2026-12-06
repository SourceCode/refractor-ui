import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ServiceDependencyMap } from './index';

describe('ServiceDependencyMap', () => {
  it('renders SVG topology with viewBox and prism-contain-box and selects nodes', () => {
    const ref = createRef<HTMLDivElement>();
    const onSelectNode = vi.fn();
    render(<ServiceDependencyMap ref={ref} onSelectNode={onSelectNode} data-testid="sdm-root" />);

    expect(ref.current).toBe(screen.getByTestId('sdm-root'));
    const svg = screen.getByRole('group', { name: 'Service Dependency Map' });
    expect(svg).toHaveAttribute('viewBox', '0 0 520 220');
    expect(svg).toHaveClass('prism-contain-box');

    fireEvent.click(screen.getByRole('button', { name: /payments-svc/i }));
    expect(onSelectNode).toHaveBeenCalledWith(expect.objectContaining({ id: 'pay' }));
  });
});
