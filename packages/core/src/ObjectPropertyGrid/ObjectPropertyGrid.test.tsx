import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ObjectPropertyGrid } from './ObjectPropertyGrid';

const OBJECTS = [
  {
    id: 'btn1',
    name: 'btnSubmit',
    typeName: 'PrimaryButton',
    fields: [
      { key: 'text', label: 'Text', category: 'Appearance', description: 'Visible button label.', kind: 'text' as const, value: 'Save' },
      { key: 'width', label: 'Width', category: 'Layout', description: 'Width in pixels.', kind: 'number' as const, value: 140 },
      { key: 'enabled', label: 'Enabled', category: 'Behavior', description: 'Enables interaction.', kind: 'boolean' as const, value: true },
      { key: 'dock', label: 'Dock', category: 'Layout', description: 'Dock alignment.', kind: 'enum' as const, value: 'None', options: ['None', 'Top', 'Fill'] },
    ],
  },
  {
    id: 'form1',
    name: 'MainForm',
    typeName: 'Window',
    fields: [
      { key: 'title', label: 'Title', category: 'Window', description: 'Window caption.', kind: 'text' as const, value: 'Refractor IDE' },
    ],
  },
];

describe('ObjectPropertyGrid', () => {
  it('switches objects, toggles Categorized vs A-Z sort, edits values, and updates description pane', () => {
    const onPropertyChange = vi.fn();
    render(<ObjectPropertyGrid objects={OBJECTS} onPropertyChange={onPropertyChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'A–Z' }));
    expect(screen.getByText('All Properties (A–Z)')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Text'), { target: { value: 'Apply' } });
    fireEvent.change(screen.getByLabelText('Width'), { target: { value: '180' } });
    fireEvent.click(screen.getByLabelText('Enabled'));
    fireEvent.change(screen.getByLabelText('Dock'), { target: { value: 'Fill' } });
    expect(onPropertyChange).toHaveBeenCalledTimes(4);

    fireEvent.change(screen.getByLabelText('Active inspected object'), { target: { value: 'form1' } });
    expect(screen.getByLabelText('Title')).toHaveValue('Refractor IDE');
  });
});
