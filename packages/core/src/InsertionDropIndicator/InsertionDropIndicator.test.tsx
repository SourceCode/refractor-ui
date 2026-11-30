import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { InsertionDropIndicator } from './InsertionDropIndicator';

describe('InsertionDropIndicator', () => {
  it('renders horizontal and vertical drop guides and triggers optional insert action', () => {
    const onInsert = vi.fn();
    const { rerender } = render(
      <InsertionDropIndicator label="Insert below Hero" onInsert={onInsert} />
    );

    const insertBtn = screen.getByRole('button', { name: 'Insert below Hero' });
    fireEvent.click(insertBtn);
    expect(onInsert).toHaveBeenCalledTimes(1);

    rerender(
      <InsertionDropIndicator orientation="vertical" active={false} label="Insert column" />
    );
    const status = screen.getByRole('status', { name: 'Insert column' });
    expect(status).toHaveAttribute('data-orientation', 'vertical');
    expect(status).toHaveTextContent('Insert column');
  });
});
