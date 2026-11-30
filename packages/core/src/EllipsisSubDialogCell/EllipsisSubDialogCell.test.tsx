import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EllipsisSubDialogCell } from './EllipsisSubDialogCell';

describe('EllipsisSubDialogCell', () => {
  it('launches sub-dialog via ellipsis trigger and commits updated value', () => {
    const onCommit = vi.fn();
    render(
      <EllipsisSubDialogCell
        propertyName="OutputPath"
        value="dist/bin/app.exe"
        editorKind="path"
        onCommit={onCommit}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Edit OutputPath' }));
    const input = screen.getByLabelText('OutputPath value');
    fireEvent.change(input, { target: { value: 'dist/release/app.exe' } });
    fireEvent.click(screen.getByRole('button', { name: 'OK' }));

    expect(onCommit).toHaveBeenCalledWith('dist/release/app.exe');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
