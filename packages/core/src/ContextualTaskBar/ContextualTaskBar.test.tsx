import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ContextualTaskBar } from './index';

describe('ContextualTaskBar', () => {
  it('triggers quick actions and toggles pin and collapse states', () => {
    const ref = createRef<HTMLDivElement>();
    const onAction = vi.fn();
    const onPinChange = vi.fn();
    const onCollapseChange = vi.fn();

    render(
      <ContextualTaskBar
        ref={ref}
        selectionLabel="Hero Subject"
        onAction={onAction}
        onPinChange={onPinChange}
        onCollapseChange={onCollapseChange}
        data-testid="ctb-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('ctb-root'));
    expect(ContextualTaskBar.displayName).toBe('ContextualTaskBar');
    expect(screen.getByText('Hero Subject')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Remove Background' }));
    expect(onAction).toHaveBeenCalledWith('remove-background');

    fireEvent.click(screen.getByRole('button', { name: 'Generative Fill' }));
    expect(onAction).toHaveBeenCalledWith('generative-fill');

    const pinBtn = screen.getByRole('button', { name: 'Pin task bar' });
    fireEvent.click(pinBtn);
    expect(onPinChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: 'Unpin task bar' })).toHaveAttribute('aria-pressed', 'true');

    const collapseBtn = screen.getByRole('button', { name: 'Collapse task bar' });
    fireEvent.click(collapseBtn);
    expect(onCollapseChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole('button', { name: 'Select Subject' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Expand task bar' }));
    expect(onCollapseChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole('button', { name: 'Select Subject' })).toBeInTheDocument();
  });
});
