import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SectionBackgroundInspector } from './SectionBackgroundInspector';

describe('SectionBackgroundInspector', () => {
  it('switches backdrop tabs, edits media URL, and updates overlay opacity & parallax sliders', () => {
    const onChange = vi.fn();
    render(<SectionBackgroundInspector onChange={onChange} />);

    fireEvent.click(screen.getByRole('tab', { name: 'image' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ mode: 'image' }));

    fireEvent.change(screen.getByLabelText('Backdrop media URL'), {
      target: { value: '/media/aurora.webp' },
    });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ mediaUrl: '/media/aurora.webp' }));

    fireEvent.change(screen.getByLabelText('Overlay opacity'), { target: { value: '60' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ overlayOpacity: 60 }));

    fireEvent.change(screen.getByLabelText('Scroll parallax speed'), { target: { value: '45' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ parallaxSpeed: 45 }));
  });
});
