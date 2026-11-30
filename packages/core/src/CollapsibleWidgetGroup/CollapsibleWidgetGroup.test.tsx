import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CollapsibleWidgetGroup } from './index';

describe('CollapsibleWidgetGroup', () => {
  it('collapses and expands bundled widgets cleanly', () => {
    const ref = createRef<HTMLDivElement>();
    const onToggle = vi.fn();
    render(
      <CollapsibleWidgetGroup ref={ref} title="Edge Metrics" onToggle={onToggle} data-testid="cwg-root">
        <div>Custom Chart Body</div>
      </CollapsibleWidgetGroup>
    );

    expect(ref.current).toBe(screen.getByTestId('cwg-root'));
    expect(screen.getByText('Custom Chart Body')).toBeInTheDocument();

    const toggleBtn = screen.getByRole('button', { name: 'Edge Metrics' });
    fireEvent.click(toggleBtn);
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.queryByText('Custom Chart Body')).not.toBeInTheDocument();
  });
});
