import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryThresholdKpiTile } from './index';

describe('QueryThresholdKpiTile', () => {
  it('evaluates ok, warning, and critical states for above and below directions', () => {
    const ref = createRef<HTMLDivElement>();
    const { rerender } = render(
      <QueryThresholdKpiTile ref={ref} value={120} warningThreshold={200} criticalThreshold={400} data-testid="kpi" />
    );

    expect(ref.current).toBe(screen.getByTestId('kpi'));
    expect(screen.getByTestId('kpi')).toHaveAttribute('data-status', 'ok');

    rerender(<QueryThresholdKpiTile value={250} warningThreshold={200} criticalThreshold={400} data-testid="kpi" />);
    expect(screen.getByTestId('kpi')).toHaveAttribute('data-status', 'warning');

    rerender(<QueryThresholdKpiTile value={450} warningThreshold={200} criticalThreshold={400} data-testid="kpi" />);
    expect(screen.getByTestId('kpi')).toHaveAttribute('data-status', 'critical');

    rerender(
      <QueryThresholdKpiTile value={98.5} warningThreshold={99.5} criticalThreshold={99.0} direction="below" data-testid="kpi" />
    );
    expect(screen.getByTestId('kpi')).toHaveAttribute('data-status', 'critical');
  });
});
