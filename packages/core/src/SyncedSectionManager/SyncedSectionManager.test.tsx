import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SyncedSectionManager } from './SyncedSectionManager';

describe('SyncedSectionManager', () => {
  it('toggles global sync vs local copy and inserts instances', () => {
    const onToggleSync = vi.fn();
    const onInsertInstance = vi.fn();

    render(
      <SyncedSectionManager
        onToggleSync={onToggleSync}
        onInsertInstance={onInsertInstance}
      />
    );

    const syncSwitch = screen.getByRole('switch', { name: 'Sync Primary Glass Header' });
    expect(syncSwitch).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(syncSwitch);
    expect(onToggleSync).toHaveBeenCalledWith('global-nav', false);
    expect(syncSwitch).toHaveAttribute('aria-checked', 'false');

    const insertButtons = screen.getAllByRole('button', { name: 'Insert' });
    fireEvent.click(insertButtons[0]!);
    expect(onInsertInstance).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'global-nav', usageCount: 14 })
    );
  });

  it('handles __proto__, constructor, and toString section IDs with boolean sync state', () => {
    const onToggleSync = vi.fn();
    render(
      <SyncedSectionManager
        onToggleSync={onToggleSync}
        sections={[
          { id: '__proto__', name: 'Proto Banner', category: 'Hero', usageCount: 2, synced: false },
          { id: 'constructor', name: 'Ctor Footer', category: 'Footer', usageCount: 3, synced: false },
          { id: 'toString', name: 'ToString Nav', category: 'Header', usageCount: 1, synced: true },
        ]}
      />
    );

    const ctorSwitch = screen.getByRole('switch', { name: 'Sync Ctor Footer' });
    expect(ctorSwitch).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(ctorSwitch);
    expect(onToggleSync).toHaveBeenCalledWith('constructor', true);
    expect(ctorSwitch).toHaveAttribute('aria-checked', 'true');
  });
});
