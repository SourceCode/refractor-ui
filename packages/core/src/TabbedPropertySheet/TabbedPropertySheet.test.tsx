import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TabbedPropertySheet } from './TabbedPropertySheet';

const PAGES = [
  { id: 'general', label: 'General', content: <div>General settings</div> },
  { id: 'compiler', label: 'Compiler', content: <div>Compiler settings</div> },
  { id: 'locked', label: 'Locked', content: <div>Locked</div>, disabled: true },
];

describe('TabbedPropertySheet', () => {
  it('switches pages and invokes OK, Cancel, Apply, and Help callbacks', () => {
    const onOk = vi.fn();
    const onCancel = vi.fn();
    const onApply = vi.fn();
    const onHelp = vi.fn();
    const onActivePageChange = vi.fn();

    render(
      <TabbedPropertySheet
        title="Build Properties"
        pages={PAGES}
        stackedTabs
        dirty
        showHelp
        onOk={onOk}
        onCancel={onCancel}
        onApply={onApply}
        onHelp={onHelp}
        onActivePageChange={onActivePageChange}
      />
    );

    expect(screen.getByText('General settings')).toBeInTheDocument();
    expect(screen.getByText('Modified')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Compiler' }));
    expect(onActivePageChange).toHaveBeenCalledWith('compiler');
    expect(screen.getByText('Compiler settings')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    fireEvent.click(screen.getByRole('button', { name: 'Help' }));

    expect(onOk).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onApply).toHaveBeenCalledTimes(1);
    expect(onHelp).toHaveBeenCalledTimes(1);
  });
});
