import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { UrlRedirectMappingTable } from './UrlRedirectMappingTable';

describe('UrlRedirectMappingTable', () => {
  it('adds and deletes redirect rules and promotes primary domain', () => {
    const onAddRule = vi.fn();
    const onDeleteRule = vi.fn();
    const onSetPrimaryDomain = vi.fn();

    render(
      <UrlRedirectMappingTable
        onAddRule={onAddRule}
        onDeleteRule={onDeleteRule}
        onSetPrimaryDomain={onSetPrimaryDomain}
      />
    );

    fireEvent.change(screen.getByLabelText('Source path'), { target: { value: '/blog-v1' } });
    fireEvent.change(screen.getByLabelText('Target path'), { target: { value: '/journal' } });
    fireEvent.change(screen.getByLabelText('Redirect HTTP status code'), { target: { value: '302' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add Rule' }));

    expect(onAddRule).toHaveBeenCalledWith(
      expect.objectContaining({ sourcePath: '/blog-v1', targetPath: '/journal', statusCode: 302 })
    );
    expect(screen.getByText('/blog-v1')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Delete redirect /old-pricing' }));
    expect(onDeleteRule).toHaveBeenCalledWith('r1');

    const primaryButtons = screen.getAllByRole('button', { name: 'Set Primary' });
    fireEvent.click(primaryButtons[0]!);
    expect(onSetPrimaryDomain).toHaveBeenCalledWith('www.refractor.design');
  });
});
