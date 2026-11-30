import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GroupBoxFrame } from './GroupBoxFrame';

describe('GroupBoxFrame', () => {
  it('renders semantic fieldset, legend title, description, and propagates disabled state', () => {
    render(
      <GroupBoxFrame title="Code Generation" description="Runtime optimization switches" disabled>
        <label>
          <input type="checkbox" /> Enable LTO
        </label>
      </GroupBoxFrame>
    );

    expect(screen.getByText('Code Generation').tagName).toBe('LEGEND');
    expect(screen.getByText('Runtime optimization switches')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });
});
