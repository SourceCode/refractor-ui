import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BoxModelSpacingEditor } from './BoxModelSpacingEditor';

describe('BoxModelSpacingEditor', () => {
  it('updates all sides when linked and individual sides when unlinked', () => {
    const onChange = vi.fn();
    render(<BoxModelSpacingEditor onChange={onChange} />);

    // Linked margin update sets all 4 margin sides
    fireEvent.change(screen.getByLabelText('margin top'), { target: { value: '32' } });
    expect(onChange).toHaveBeenLastCalledWith({
      margin: { top: 32, right: 32, bottom: 32, left: 32 },
      padding: { top: 24, right: 24, bottom: 24, left: 24 },
    });

    // Unlink padding and update only padding left
    fireEvent.click(screen.getByRole('button', { name: 'Padding Linked' }));
    fireEvent.change(screen.getByLabelText('padding left'), { target: { value: '12' } });
    expect(onChange).toHaveBeenLastCalledWith({
      margin: { top: 32, right: 32, bottom: 32, left: 32 },
      padding: { top: 24, right: 24, bottom: 24, left: 12 },
    });
  });
});
