import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DataLinkingFieldsInspector } from './index';

describe('DataLinkingFieldsInspector', () => {
  it('switches records, toggles field visibility, and adds inline formula badges with Enter or button', () => {
    const ref = createRef<HTMLDivElement>();
    const onRecordChange = vi.fn();
    const onFieldsChange = vi.fn();
    render(
      <DataLinkingFieldsInspector
        ref={ref}
        onRecordChange={onRecordChange}
        onFieldsChange={onFieldsChange}
        data-testid="dlfi-root"
      />
    );

    expect(ref.current).toBe(screen.getByTestId('dlfi-root'));
    expect(DataLinkingFieldsInspector.displayName).toBe('DataLinkingFieldsInspector');
    expect(screen.getByText('=SUM(cost)')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Hide field owner' }));
    expect(onFieldsChange).toHaveBeenCalledWith(
      'rec-1',
      expect.arrayContaining([expect.objectContaining({ key: 'owner', visible: false })])
    );

    const formulaInput = screen.getByLabelText('New inline formula');
    fireEvent.change(formulaInput, { target: { value: 'COUNT(nodes)' } });
    fireEvent.keyDown(formulaInput, { key: 'Enter' });
    expect(screen.getByText('=COUNT(nodes)')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Bound data record'), { target: { value: 'rec-2' } });
    expect(onRecordChange).toHaveBeenCalledWith(expect.objectContaining({ id: 'rec-2' }));
    expect(screen.getByText('=AVG(p95_ms)')).toBeInTheDocument();
  });
});
