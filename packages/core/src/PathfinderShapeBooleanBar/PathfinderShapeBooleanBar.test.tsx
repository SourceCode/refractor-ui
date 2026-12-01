import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PathfinderShapeBooleanBar } from './index';

describe('PathfinderShapeBooleanBar', () => {
  it('triggers all five boolean geometry operations and updates status feedback', () => {
    const ref = createRef<HTMLDivElement>();
    const onOperation = vi.fn();
    render(
      <PathfinderShapeBooleanBar ref={ref} selectedCount={3} onOperation={onOperation} data-testid="psbb-root" />
    );

    expect(ref.current).toBe(screen.getByTestId('psbb-root'));
    expect(PathfinderShapeBooleanBar.displayName).toBe('PathfinderShapeBooleanBar');
    expect(screen.getByRole('status')).toHaveTextContent('3 shapes · Ready');

    const ops: ReadonlyArray<[string, string]> = [
      ['Unite', 'unite'],
      ['Minus Front', 'minus-front'],
      ['Intersect', 'intersect'],
      ['Exclude', 'exclude'],
      ['Flatten / Expand', 'flatten-expand'],
    ];

    for (const [label, expected] of ops) {
      const btn = screen.getByRole('button', { name: label });
      fireEvent.click(btn);
      expect(btn).toHaveAttribute('aria-pressed', 'true');
      expect(onOperation).toHaveBeenLastCalledWith(expected);
      expect(screen.getByRole('status')).toHaveTextContent(`3 shapes · ${label}`);
    }
  });

  it('disables binary operations when fewer than 2 shapes are selected', () => {
    render(<PathfinderShapeBooleanBar selectedCount={1} />);
    expect(screen.getByRole('button', { name: 'Unite' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Flatten / Expand' })).not.toBeDisabled();
  });
});
