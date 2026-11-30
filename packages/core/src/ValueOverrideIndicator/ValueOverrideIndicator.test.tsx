import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ValueOverrideIndicator } from './ValueOverrideIndicator';

describe('ValueOverrideIndicator', () => {
  it('distinguishes inherited vs overridden values and fires Reset to Default', () => {
    const onReset = vi.fn();
    const { rerender } = render(
      <ValueOverrideIndicator
        label="Optimization Level"
        defaultValue="-O2"
        value="-O2"
        onReset={onReset}
        data-testid="ind"
      />
    );

    expect(screen.getByTestId('ind')).toHaveAttribute('data-overridden', 'false');
    expect(screen.getByText('(Inherited)')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Reset/ })).not.toBeInTheDocument();

    rerender(
      <ValueOverrideIndicator
        label="Optimization Level"
        defaultValue="-O2"
        value="-O3"
        onReset={onReset}
        data-testid="ind"
      />
    );

    expect(screen.getByTestId('ind')).toHaveAttribute('data-overridden', 'true');
    expect(screen.getByText('(Overridden)')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reset Optimization Level to default' }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
