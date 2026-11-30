import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { RankedBreakdownList } from './index';

describe('RankedBreakdownList', () => {
  it('sorts items descending and fires onSelectItem on click', () => {
    const ref = createRef<HTMLDivElement>();
    const onSelectItem = vi.fn();
    render(
      <RankedBreakdownList
        ref={ref}
        items={[
          { id: 'a', label: 'GET /small', value: 10 },
          { id: 'b', label: 'POST /large', value: 90 },
        ]}
        onSelectItem={onSelectItem}
        data-testid="rbl-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('rbl-root'));
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toHaveTextContent('POST /large');
    fireEvent.click(buttons[0]!);
    expect(onSelectItem).toHaveBeenCalledWith(expect.objectContaining({ id: 'b' }));
  });

  it('renders empty state when no items exist', () => {
    render(<RankedBreakdownList items={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent(/no breakdown metrics/i);
  });
});
