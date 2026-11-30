import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LogContextDrawer } from './index';

describe('LogContextDrawer', () => {
  it('switches between JSON Attributes and View in Context tabs and invokes onClose', () => {
    const ref = createRef<HTMLDivElement>();
    const onClose = vi.fn();
    render(<LogContextDrawer ref={ref} onClose={onClose} data-testid="lcd-root" />);

    expect(ref.current).toBe(screen.getByTestId('lcd-root'));
    expect(screen.getByText('tr-9f4a-8c21')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /View in Context/i }));
    expect(screen.getByText(/Circuit breaker opened/i)).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Close log context drawer'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
