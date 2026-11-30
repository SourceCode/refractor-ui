import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { StickyNoteBulkCreator, type CreatedStickyNote } from './index';

describe('StickyNoteBulkCreator', () => {
  it('switches tones, adds/removes tags (IME-safe), and bulk-creates notes from lines', () => {
    const ref = createRef<HTMLDivElement>();
    const onBulkCreate = vi.fn<(notes: ReadonlyArray<CreatedStickyNote>) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { StickyNoteBulkCreator: { className: 'theme-sticky-creator' } } }}
      >
        <StickyNoteBulkCreator ref={ref} onBulkCreate={onBulkCreate} data-testid="sticky-root" />
      </PrismThemeProvider>
    );

    expect(StickyNoteBulkCreator.displayName).toBe('StickyNoteBulkCreator');
    expect(ref.current).toBe(screen.getByTestId('sticky-root'));
    expect(screen.getByTestId('sticky-root')).toHaveClass('refractor-sticky-note-bulk-creator', 'theme-sticky-creator');

    fireEvent.click(screen.getByRole('radio', { name: 'Emerald tone' }));
    expect(screen.getByRole('radio', { name: 'Emerald tone' })).toHaveAttribute('aria-checked', 'true');

    const tagInput = screen.getByLabelText('Add sticky note tag');
    fireEvent.change(tagInput, { target: { value: 'priority' } });
    // IME composition Enter is ignored
    const composingEnter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
    Object.defineProperty(composingEnter, 'isComposing', { value: true });
    fireEvent(tagInput, composingEnter);
    expect(screen.queryByText('priority')).toBeNull();

    fireEvent.keyDown(tagInput, { key: 'Enter' });
    expect(screen.getByText('priority')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Remove tag ux' }));
    expect(screen.queryByText('ux')).toBeNull();

    // Open Bulk Mode
    fireEvent.click(screen.getByRole('button', { name: /Bulk Mode/i }));
    const createBtn = screen.getByRole('button', { name: 'Create Notes' });
    expect(createBtn).toBeDisabled();

    fireEvent.change(screen.getByLabelText('Bulk sticky note lines'), {
      target: { value: 'First idea\n\nSecond idea\nThird idea' },
    });
    fireEvent.click(createBtn);
    expect(onBulkCreate).toHaveBeenCalledTimes(1);
    expect(onBulkCreate.mock.calls[0]?.[0]).toHaveLength(3);
    expect(screen.getByRole('status')).toHaveTextContent('Created 3 sticky notes');
  });
});
