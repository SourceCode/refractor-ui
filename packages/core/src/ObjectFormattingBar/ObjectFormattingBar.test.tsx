import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ObjectFormattingBar } from './index';

describe('ObjectFormattingBar', () => {
  it('updates typography, tone swatches, stroke, opacity, and applies quick presets', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    const onPresetApply = vi.fn();

    render(
      <ObjectFormattingBar
        ref={ref}
        onChange={onChange}
        onPresetApply={onPresetApply}
        data-testid="ofb-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('ofb-root'));
    expect(ObjectFormattingBar.displayName).toBe('ObjectFormattingBar');

    fireEvent.change(screen.getByLabelText('Font family'), { target: { value: 'JetBrains Mono' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ fontFamily: 'JetBrains Mono' }));

    fireEvent.change(screen.getByLabelText('Font size'), { target: { value: '22' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ fontSize: 22 }));

    fireEvent.click(screen.getByRole('button', { name: 'Align right' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ textAlign: 'right' }));

    fireEvent.click(screen.getByRole('button', { name: 'Fill tone Emerald' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ fillTone: 'emerald' }));

    fireEvent.click(screen.getByRole('button', { name: 'Border tone Rose' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ borderTone: 'rose' }));

    fireEvent.change(screen.getByLabelText('Line weight'), { target: { value: '4' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ lineWeight: 4 }));

    fireEvent.change(screen.getByLabelText('Object opacity'), { target: { value: '70' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ opacity: 70 }));

    fireEvent.click(screen.getByRole('button', { name: 'Wire' }));
    expect(onPresetApply).toHaveBeenCalledWith(
      'wireframe',
      expect.objectContaining({ fillTone: 'transparent', borderTone: 'slate', lineWeight: 2, opacity: 100 })
    );
  });
});
