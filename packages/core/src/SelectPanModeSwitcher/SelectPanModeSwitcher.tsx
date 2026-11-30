'use client';

import { useEffect, useState } from 'react';
import { Hand, MousePointer2 } from 'lucide-react';
import type { BaseProps } from '../BaseProps';
import { useControllableState } from '../hooks/useControllableState';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { cx, mergeProps } from '../utils/mergeProps';
import { STYLE_BORDER_DIVIDER, STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type CanvasInteractionMode = 'select' | 'pan';

export interface SelectPanModeSwitcherProps extends BaseProps<HTMLDivElement> {
  /** Controlled active interaction mode (`select` or `pan`). */
  mode?: CanvasInteractionMode;
  /** Initial uncontrolled interaction mode (defaults to `'select'`). */
  defaultMode?: CanvasInteractionMode;
  /** Fired when user switches between Select and Pan modes. */
  onModeChange?: (mode: CanvasInteractionMode) => void;
  /** Enables temporary Spacebar hold-to-pan override cue (defaults to `true`). */
  enableSpacebarPan?: boolean;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('select-pan-mode-switcher');

function SelectPanModeSwitcherInner({
  mode,
  defaultMode = 'select',
  onModeChange,
  enableSpacebarPan = true,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: SelectPanModeSwitcherProps) {
  const override = useComponentOverride('SelectPanModeSwitcher');
  const [activeMode, setActiveMode] = useControllableState<CanvasInteractionMode>({
    value: mode,
    defaultValue: defaultMode,
    onChange: onModeChange,
  });
  const [spacePanActive, setSpacePanActive] = useState(false);

  useEffect(() => {
    if (!enableSpacebarPan) {
      setSpacePanActive(false);
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing || event.code !== 'Space') return;
      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        (target instanceof HTMLElement && target.isContentEditable)
      ) {
        return;
      }
      setSpacePanActive(true);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        setSpacePanActive(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [enableSpacebarPan]);

  const effectiveMode: CanvasInteractionMode = spacePanActive ? 'pan' : activeMode;

  const merged = mergeProps({
    themeTarget: themeProps('SelectPanModeSwitcher', {
      mode: effectiveMode,
      spacePan: spacePanActive,
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-full p-1 inline-flex flex-wrap items-center gap-1 max-w-full min-w-0 select-none`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="group" aria-label="Pointer and Pan mode switcher" {...rest} {...merged}>
      <button
        type="button"
        aria-pressed={effectiveMode === 'select'}
        onClick={() => setActiveMode('select')}
        className={cx(
          'prism-focus-ring h-7 px-2.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer border transition-colors',
          effectiveMode === 'select' ? 'prism-btn-primary' : 'prism-well'
        )}
        style={effectiveMode === 'select' ? undefined : STYLE_BORDER_DIVIDER}
      >
        <MousePointer2 aria-hidden="true" className="w-3.5 h-3.5" />
        <span>Select</span>
        <kbd className="font-mono text-[10px] opacity-75">V</kbd>
      </button>

      <button
        type="button"
        aria-pressed={effectiveMode === 'pan'}
        onClick={() => setActiveMode('pan')}
        className={cx(
          'prism-focus-ring h-7 px-2.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer border transition-colors',
          effectiveMode === 'pan' ? 'prism-btn-primary' : 'prism-well'
        )}
        style={effectiveMode === 'pan' ? undefined : STYLE_BORDER_DIVIDER}
      >
        <Hand aria-hidden="true" className="w-3.5 h-3.5" />
        <span>Pan</span>
        <kbd className="font-mono text-[10px] opacity-75">H</kbd>
      </button>

      {enableSpacebarPan ? (
        <span
          data-testid="spacebar-pan-cue"
          className="px-2 py-0.5 rounded-full text-[10px] font-mono border"
          style={
            spacePanActive
              ? {
                  borderColor: 'var(--prism-primary-main)',
                  color: 'var(--prism-primary-main)',
                  backgroundColor: 'color-mix(in srgb, var(--prism-primary-main) 14%, transparent)',
                }
              : {
                  borderColor: 'var(--prism-divider)',
                  ...STYLE_TEXT_SECONDARY,
                }
          }
        >
          {spacePanActive ? (
            <span style={STYLE_TEXT_PRIMARY}>Space Panning</span>
          ) : (
            'Hold Space to Pan'
          )}
        </span>
      ) : null}
    </div>
  );
}

export const SelectPanModeSwitcher = /*#__PURE__*/ memoWithDisplayName(
  SelectPanModeSwitcherInner,
  'SelectPanModeSwitcher'
);
