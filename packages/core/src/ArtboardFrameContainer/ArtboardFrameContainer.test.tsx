import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PrismThemeProvider } from '../theme/PrismThemeProvider';
import { ArtboardFrameContainer, type ArtboardAspectPreset } from './index';

describe('ArtboardFrameContainer', () => {
  it('switches aspect presets, fires slide/export callbacks, and forwards ref/override', () => {
    const ref = createRef<HTMLDivElement>();
    const onAspectPresetChange = vi.fn<(p: ArtboardAspectPreset) => void>();
    const onPresentSlide = vi.fn();
    const onExportFrame = vi.fn<(p: ArtboardAspectPreset) => void>();

    render(
      <PrismThemeProvider
        theme={{ components: { ArtboardFrameContainer: { className: 'theme-artboard' } } }}
      >
        <ArtboardFrameContainer
          ref={ref}
          onAspectPresetChange={onAspectPresetChange}
          onPresentSlide={onPresentSlide}
          onExportFrame={onExportFrame}
          data-testid="artboard-root"
        />
      </PrismThemeProvider>
    );

    expect(ArtboardFrameContainer.displayName).toBe('ArtboardFrameContainer');
    expect(ref.current).toBe(screen.getByTestId('artboard-root'));
    expect(screen.getByTestId('artboard-root')).toHaveClass('refractor-artboard-frame-container', 'theme-artboard');

    fireEvent.click(screen.getByRole('radio', { name: 'Mobile' }));
    expect(onAspectPresetChange).toHaveBeenCalledWith('Mobile');

    fireEvent.click(screen.getByRole('button', { name: 'Present frame as slide' }));
    expect(onPresentSlide).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Export frame' }));
    expect(onExportFrame).toHaveBeenCalledWith('Mobile');
  });
});
