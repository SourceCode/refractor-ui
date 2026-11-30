import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HeartbeatCheckTile } from './index';

describe('HeartbeatCheckTile', () => {
  it('displays pass, warning, and fail counts accurately', () => {
    const ref = createRef<HTMLDivElement>();
    render(<HeartbeatCheckTile ref={ref} data-testid="hct-root" />);

    expect(ref.current).toBe(screen.getByTestId('hct-root'));
    expect(screen.getByText('2 PASS')).toBeInTheDocument();
    expect(screen.getByText('1 WARN')).toBeInTheDocument();
    expect(screen.getByText('1 FAIL')).toBeInTheDocument();
  });
});
