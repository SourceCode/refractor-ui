import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HostContainerHexMap } from './index';

describe('HostContainerHexMap', () => {
  it('renders grouped clusters, switches metrics, zooms, and selects hosts', () => {
    const ref = createRef<HTMLDivElement>();
    const onSelectHost = vi.fn();
    render(<HostContainerHexMap ref={ref} onSelectHost={onSelectHost} data-testid="hex-root" />);

    expect(ref.current).toBe(screen.getByTestId('hex-root'));
    expect(HostContainerHexMap.displayName).toBe('HostContainerHexMap');
    expect(screen.getByText('us-east-1')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'memory' }));
    expect(screen.getByRole('button', { name: 'memory' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByLabelText('Zoom in hex map'));
    fireEvent.click(screen.getByLabelText('Zoom out hex map'));

    const hostBtn = screen.getByRole('button', { name: /prod-us-east-03/i });
    fireEvent.click(hostBtn);
    expect(onSelectHost).toHaveBeenCalledWith(expect.objectContaining({ id: 'h-3' }));
  });

  it('renders empty state when hosts array is empty', () => {
    render(<HostContainerHexMap hosts={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent(/no active hosts/i);
  });
});
