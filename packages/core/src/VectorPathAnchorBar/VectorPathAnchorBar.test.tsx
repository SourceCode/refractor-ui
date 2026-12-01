import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { VectorPathAnchorBar } from './index';

describe('VectorPathAnchorBar', () => {
  it('switches anchor types, triggers split/join, simplifies path, and converts shape to curves', () => {
    const ref = createRef<HTMLDivElement>();
    const onAnchorTypeChange = vi.fn();
    const onSplitPath = vi.fn();
    const onJoinPath = vi.fn();
    const onSimplify = vi.fn();
    const onConvertToCurves = vi.fn();

    render(
      <VectorPathAnchorBar
        ref={ref}
        nodeCount={40}
        onAnchorTypeChange={onAnchorTypeChange}
        onSplitPath={onSplitPath}
        onJoinPath={onJoinPath}
        onSimplify={onSimplify}
        onConvertToCurves={onConvertToCurves}
        data-testid="vpab-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('vpab-root'));
    expect(VectorPathAnchorBar.displayName).toBe('VectorPathAnchorBar');

    const cornerBtn = screen.getByRole('button', { name: 'Corner' });
    fireEvent.click(cornerBtn);
    expect(cornerBtn).toHaveAttribute('aria-pressed', 'true');
    expect(onAnchorTypeChange).toHaveBeenCalledWith('corner');

    fireEvent.click(screen.getByRole('button', { name: 'Split Path' }));
    expect(onSplitPath).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Join Path' }));
    expect(onJoinPath).toHaveBeenCalledTimes(1);

    fireEvent.change(screen.getByLabelText('Simplify path tolerance'), { target: { value: '50' } });
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(onSimplify).toHaveBeenCalledWith(50, 25);

    const convertBtn = screen.getByRole('button', { name: 'Convert Shape to Curves' });
    fireEvent.click(convertBtn);
    expect(convertBtn).toHaveAttribute('aria-pressed', 'true');
    expect(onConvertToCurves).toHaveBeenCalledTimes(1);
  });

  it('disables all buttons when disabled is true', () => {
    render(<VectorPathAnchorBar disabled />);
    expect(screen.getByRole('button', { name: 'Split Path' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Apply' })).toBeDisabled();
  });
});
