import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ToolOptionsBar } from './index';

describe('ToolOptionsBar', () => {
  it('swaps dynamic option fields when switching tools and resets to defaults', () => {
    const ref = createRef<HTMLDivElement>();
    const onToolChange = vi.fn();
    const onOptionsChange = vi.fn();
    const onResetTool = vi.fn();

    render(
      <ToolOptionsBar
        ref={ref}
        onToolChange={onToolChange}
        onOptionsChange={onOptionsChange}
        onResetTool={onResetTool}
        data-testid="tob-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('tob-root'));
    expect(ToolOptionsBar.displayName).toBe('ToolOptionsBar');

    const sizeSlider = screen.getByLabelText('Brush size');
    fireEvent.change(sizeSlider, { target: { value: '64' } });
    expect(onOptionsChange).toHaveBeenCalledWith('brush', expect.objectContaining({ size: 64 }));

    fireEvent.click(screen.getByRole('button', { name: 'Magic Wand' }));
    expect(onToolChange).toHaveBeenCalledWith('wand');
    expect(screen.getByLabelText('Wand tolerance')).toBeInTheDocument();
    expect(screen.getByLabelText('Selection feathering')).toBeInTheDocument();
    expect(screen.queryByLabelText('Brush smoothing')).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Wand tolerance'), { target: { value: '80' } });
    expect(onOptionsChange).toHaveBeenCalledWith('wand', expect.objectContaining({ tolerance: 80 }));

    fireEvent.click(screen.getByRole('button', { name: 'Text' }));
    expect(screen.getByLabelText('Text font size')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Align center' }));
    expect(onOptionsChange).toHaveBeenCalledWith('text', expect.objectContaining({ alignment: 'center' }));

    fireEvent.click(screen.getByRole('button', { name: 'Move' }));
    fireEvent.click(screen.getByLabelText('Auto-select layer'));
    expect(onOptionsChange).toHaveBeenCalledWith('move', expect.objectContaining({ autoSelect: false }));

    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(onResetTool).toHaveBeenCalledWith('move', expect.objectContaining({ size: 24, autoSelect: true }));
  });

  it('supports eraser and lasso tool options', () => {
    const onOptionsChange = vi.fn();
    render(<ToolOptionsBar defaultTool="eraser" onOptionsChange={onOptionsChange} />);

    fireEvent.change(screen.getByLabelText('Eraser hardness'), { target: { value: '50' } });
    expect(onOptionsChange).toHaveBeenCalledWith('eraser', expect.objectContaining({ hardness: 50 }));

    fireEvent.click(screen.getByRole('button', { name: 'Lasso' }));
    fireEvent.click(screen.getByLabelText('Anti-alias'));
    expect(onOptionsChange).toHaveBeenCalledWith('lasso', expect.objectContaining({ antiAlias: false }));
  });
});
