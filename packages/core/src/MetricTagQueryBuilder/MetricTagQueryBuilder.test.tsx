import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MetricTagQueryBuilder } from './index';

describe('MetricTagQueryBuilder', () => {
  it('updates aggregation, adds/removes tags, and emits live expression', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<MetricTagQueryBuilder ref={ref} onChange={onChange} data-testid="mtqb-root" />);

    expect(ref.current).toBe(screen.getByTestId('mtqb-root'));

    fireEvent.change(screen.getByLabelText('Metric aggregation'), { target: { value: 'sum' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ aggregation: 'sum' }));

    const input = screen.getByLabelText('Add metric tag filter');
    fireEvent.change(input, { target: { value: 'tier:edge' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('tier:edge')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Remove tag tier:edge'));
    expect(screen.queryByText('tier:edge')).not.toBeInTheDocument();
  });
});
