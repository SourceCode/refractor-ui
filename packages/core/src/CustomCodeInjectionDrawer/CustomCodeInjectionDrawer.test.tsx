import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CustomCodeInjectionDrawer } from './CustomCodeInjectionDrawer';

describe('CustomCodeInjectionDrawer', () => {
  it('switches code scopes, edits snippets, and invokes onSave', () => {
    const onChange = vi.fn();
    const onSave = vi.fn();

    render(<CustomCodeInjectionDrawer onChange={onChange} onSave={onSave} />);

    fireEvent.click(screen.getByRole('tab', { name: 'Live CSS' }));
    const editor = screen.getByLabelText('Live CSS editor');
    fireEvent.change(editor, { target: { value: '.custom { opacity: 0.9; }' } });
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ css: '.custom { opacity: 0.9; }' })
    );

    fireEvent.click(screen.getByRole('button', { name: 'Save Code' }));
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ css: '.custom { opacity: 0.9; }' })
    );
  });
});
