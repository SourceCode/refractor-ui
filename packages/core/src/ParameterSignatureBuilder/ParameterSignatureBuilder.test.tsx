import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { formatSignaturePreview, ParameterSignatureBuilder } from './ParameterSignatureBuilder';

const PARAMS = [
  { id: 'p1', name: 'ior', dataType: 'number', defaultValue: '1.5', modifiers: ['const' as const] },
  { id: 'p2', name: 'tint', dataType: 'string', defaultValue: '', modifiers: ['optional' as const] },
];

describe('ParameterSignatureBuilder', () => {
  it('formats live signature previews and edits, toggles modifiers, adds, and deletes rows', () => {
    const onChange = vi.fn();
    expect(formatSignaturePreview('applyLens', PARAMS)).toBe(
      'applyLens(const ior: number = 1.5, tint?: string)'
    );

    render(<ParameterSignatureBuilder symbolName="applyLens" parameters={PARAMS} onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: '+ Add Parameter' }));
    expect(onChange).toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText('Parameter name p1'), { target: { value: 'index' } });
    fireEvent.click(screen.getAllByRole('button', { name: 'in' })[0]!);
    fireEvent.click(screen.getByRole('button', { name: 'Remove ior' }));
    expect(onChange).toHaveBeenCalledTimes(4);
  });
});
