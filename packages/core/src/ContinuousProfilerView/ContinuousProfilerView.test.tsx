import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ContinuousProfilerView } from './index';

describe('ContinuousProfilerView', () => {
  it('switches between CPU Cycles, Heap Memory, and Lock Contention dimensions', () => {
    const ref = createRef<HTMLDivElement>();
    render(<ContinuousProfilerView ref={ref} data-testid="cpv-root" />);

    expect(ref.current).toBe(screen.getByTestId('cpv-root'));
    expect(screen.getByText('94 %')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Heap Memory' }));
    expect(screen.getByText('128 MB')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Lock Contention' }));
    expect(screen.getByText('42 ms')).toBeInTheDocument();
  });
});
