import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ConfigurationScopeBar } from './ConfigurationScopeBar';

describe('ConfigurationScopeBar', () => {
  it('switches configuration and platform context and triggers manager button', () => {
    const onConfigurationChange = vi.fn();
    const onPlatformChange = vi.fn();
    const onOpenManager = vi.fn();

    render(
      <ConfigurationScopeBar
        configuration="Debug"
        onConfigurationChange={onConfigurationChange}
        platform="x64"
        onPlatformChange={onPlatformChange}
        onOpenManager={onOpenManager}
      />
    );

    fireEvent.change(screen.getByLabelText('Configuration'), { target: { value: 'Release' } });
    fireEvent.change(screen.getByLabelText('Platform'), { target: { value: 'ARM64' } });
    fireEvent.click(screen.getByRole('button', { name: /Configuration Manager/ }));

    expect(onConfigurationChange).toHaveBeenCalledWith('Release');
    expect(onPlatformChange).toHaveBeenCalledWith('ARM64');
    expect(onOpenManager).toHaveBeenCalledTimes(1);
  });
});
