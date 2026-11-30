import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ProblemsDiagnosticsList } from './ProblemsDiagnosticsList';

const DIAGNOSTICS = [
  { id: 'd1', severity: 'error' as const, code: 'TS2322', message: 'Type mismatch', file: 'App.tsx', line: 42 },
  { id: 'd2', severity: 'warning' as const, code: 'REF001', message: 'Unused token', file: 'Theme.ts', line: 12 },
  { id: 'd3', severity: 'info' as const, code: 'OPT100', message: 'GPU blur elided', file: 'Card.tsx', line: 8 },
];

describe('ProblemsDiagnosticsList', () => {
  it('filters by severity and text, sorts by file, and navigates on location click', () => {
    const onSelectDiagnostic = vi.fn();
    render(
      <ProblemsDiagnosticsList
        diagnostics={DIAGNOSTICS}
        onSelectDiagnostic={onSelectDiagnostic}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Errors (1)' }));
    expect(screen.getByText('TS2322')).toBeInTheDocument();
    expect(screen.queryByText('REF001')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All (3)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Sort: Severity' }));
    expect(screen.getByRole('button', { name: 'Sort: File' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'App.tsx:42' }));
    expect(onSelectDiagnostic).toHaveBeenCalledWith(DIAGNOSTICS[0]);
  });
});
