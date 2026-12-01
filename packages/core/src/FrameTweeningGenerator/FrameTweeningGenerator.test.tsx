import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { FrameTweeningGenerator } from './index';

describe('FrameTweeningGenerator', () => {
  it('configures frame endpoints, parameters, easing, and submits a tween request', () => {
    const ref = createRef<HTMLDivElement>();
    const onGenerate = vi.fn();
    const onCancel = vi.fn();

    render(
      <FrameTweeningGenerator
        ref={ref}
        data-testid="ftg-root"
        totalFrames={6}
        onGenerate={onGenerate}
        onCancel={onCancel}
      />
    );

    expect(ref.current).toBe(screen.getByTestId('ftg-root'));
    expect(FrameTweeningGenerator.displayName).toBe('FrameTweeningGenerator');

    fireEvent.change(screen.getByLabelText('From frame'), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText('To frame'), { target: { value: '5' } });
    fireEvent.change(screen.getByLabelText('Frames to insert count'), { target: { value: '12' } });
    fireEvent.click(screen.getByLabelText('Layer Effects'));
    fireEvent.change(screen.getByLabelText('Tween easing'), { target: { value: 'ease-out' } });

    fireEvent.click(screen.getByRole('button', { name: 'Generate 12 Frames' }));
    expect(onGenerate).toHaveBeenCalledWith({
      fromFrame: 2,
      toFrame: 5,
      framesToAdd: 12,
      parameters: { position: true, opacity: true, layerEffects: true },
      easing: 'ease-out',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('disables Generate when fromFrame equals toFrame or when no parameters are checked', () => {
    const onGenerate = vi.fn();
    render(<FrameTweeningGenerator onGenerate={onGenerate} />);

    fireEvent.change(screen.getByLabelText('To frame'), { target: { value: '1' } });
    const genBtn = screen.getByRole('button', { name: /Generate/i }) as HTMLButtonElement;
    expect(genBtn.disabled).toBe(true);

    fireEvent.change(screen.getByLabelText('To frame'), { target: { value: '3' } });
    expect(genBtn.disabled).toBe(false);

    fireEvent.click(screen.getByLabelText('Position'));
    fireEvent.click(screen.getByLabelText('Opacity'));
    expect(genBtn.disabled).toBe(true);

    fireEvent.change(screen.getByLabelText('Frames to insert'), { target: { value: '18' } });
    expect(screen.getByText('Result: 26 frames')).toBeTruthy();
  });
});
