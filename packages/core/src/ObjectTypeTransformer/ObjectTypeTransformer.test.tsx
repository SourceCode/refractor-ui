import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { ObjectTypeTransformer, type TransformableObjectKind } from './index';

describe('ObjectTypeTransformer', () => {
  it('renders defaults, ref passthrough, and theme override', () => {
    const ref = createRef<HTMLDivElement>();
    expect(ObjectTypeTransformer.displayName).toBe('ObjectTypeTransformer');

    render(
      <PrismThemeProvider
        theme={{
          components: {
            ObjectTypeTransformer: { className: 'theme-transform', style: { opacity: '0.96' } },
          },
        }}
      >
        <ObjectTypeTransformer ref={ref} className="local-transform" data-testid="tx-root" />
      </PrismThemeProvider>
    );

    const root = screen.getByTestId('tx-root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('refractor-object-type-transformer', 'theme-transform', 'local-transform');
    expect(screen.getByTestId('transformer-preview')).toHaveAttribute('data-object-type', 'sticky');
  });

  it('transforms between sticky, shape, card, and checklist while preserving text', () => {
    const onTransform = vi.fn<(next: TransformableObjectKind, text: string) => void>();
    const onTextChange = vi.fn<(text: string) => void>();

    render(
      <ObjectTypeTransformer onTransform={onTransform} onTextChange={onTextChange} />
    );

    fireEvent.change(screen.getByLabelText('Preserved Text'), {
      target: { value: 'Task A\nTask B' },
    });
    expect(onTextChange).toHaveBeenCalledWith('Task A\nTask B');

    fireEvent.click(screen.getByTestId('transform-btn-shape'));
    expect(onTransform).toHaveBeenLastCalledWith('shape', 'Task A\nTask B');
    expect(screen.getByTestId('transformer-preview')).toHaveAttribute('data-object-type', 'shape');

    fireEvent.click(screen.getByTestId('transform-btn-card'));
    expect(screen.getByText('Work Card')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('transform-btn-checklist'));
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(2);
    const firstCheckbox = checkboxes[0];
    if (!firstCheckbox) {
      throw new Error('Expected first checkbox');
    }
    fireEvent.click(firstCheckbox);
    expect(firstCheckbox).toBeChecked();
    fireEvent.click(firstCheckbox);
    expect(firstCheckbox).not.toBeChecked();

    // Clicking active type is a no-op
    const prevCalls = onTransform.mock.calls.length;
    fireEvent.click(screen.getByTestId('transform-btn-checklist'));
    expect(onTransform).toHaveBeenCalledTimes(prevCalls);
  });

  it('blocks interactions when disabled and renders XSS text literally', () => {
    const onTransform = vi.fn<(next: TransformableObjectKind, text: string) => void>();
    const xss = '<script>window.__tx=1</script>';
    render(
      <ObjectTypeTransformer
        defaultText={xss}
        disabled
        aria-label="Custom transformer"
        onTransform={onTransform}
      />
    );
    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByTestId('transformer-preview')).toHaveTextContent(xss);
    fireEvent.click(screen.getByTestId('transform-btn-card'));
    expect(onTransform).not.toHaveBeenCalled();
  });
});
