import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ConditionalFormattingRuleBuilder } from './index';

describe('ConditionalFormattingRuleBuilder', () => {
  it('switches combinator, adds/edits/removes rules, and handles empty state', () => {
    const ref = createRef<HTMLDivElement>();
    const onChange = vi.fn();
    render(<ConditionalFormattingRuleBuilder ref={ref} onChange={onChange} data-testid="cfrb-root" />);

    expect(ref.current).toBe(screen.getByTestId('cfrb-root'));
    expect(ConditionalFormattingRuleBuilder.displayName).toBe('ConditionalFormattingRuleBuilder');

    fireEvent.click(screen.getByRole('button', { name: 'OR' }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ combinator: 'OR' }));

    fireEvent.click(screen.getByRole('button', { name: 'Add Rule' }));
    expect(screen.getByLabelText('Rule 3 value')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Rule 3 field'), { target: { value: 'owner' } });
    fireEvent.change(screen.getByLabelText('Rule 3 operator'), { target: { value: 'equals' } });
    fireEvent.change(screen.getByLabelText('Rule 3 value'), { target: { value: 'Platform' } });
    fireEvent.change(screen.getByLabelText('Rule 3 action target'), { target: { value: 'status-badge' } });
    fireEvent.change(screen.getByLabelText('Rule 3 action tone'), { target: { value: 'success' } });

    const last = onChange.mock.calls[onChange.mock.calls.length - 1]?.[0];
    expect(last.rules[2]).toEqual(
      expect.objectContaining({
        field: 'owner',
        operator: 'equals',
        value: 'Platform',
        target: 'status-badge',
        tone: 'success',
      })
    );

    fireEvent.click(screen.getByRole('button', { name: 'Remove rule 3' }));
    fireEvent.click(screen.getByRole('button', { name: 'Remove rule 2' }));
    fireEvent.click(screen.getByRole('button', { name: 'Remove rule 1' }));
    expect(screen.getByText(/No rules configured/i)).toBeInTheDocument();
  });
});
