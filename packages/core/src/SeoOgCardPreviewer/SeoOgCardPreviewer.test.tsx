import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SeoOgCardPreviewer } from './SeoOgCardPreviewer';

describe('SeoOgCardPreviewer', () => {
  it('updates meta title, description, and slug live and reflects character count meters', () => {
    const onChange = vi.fn();
    render(<SeoOgCardPreviewer onChange={onChange} />);

    fireEvent.change(screen.getByLabelText('Meta title'), { target: { value: 'Glass Studio Launch' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ title: 'Glass Studio Launch' }));
    expect(screen.getByText('19/60')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Meta description'), { target: { value: 'Fast optical glass UI.' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ description: 'Fast optical glass UI.' }));

    fireEvent.change(screen.getByLabelText('URL slug'), { target: { value: 'launch-2026' } });
    expect(screen.getByText('https://refractor.design/launch-2026')).toBeInTheDocument();
  });
});
