'use client';

import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export type AnchorEdge = 'top' | 'right' | 'bottom' | 'left';
export type DockMode = 'none' | 'top' | 'bottom' | 'left' | 'right' | 'fill';

export interface AnchorDockSelectorProps extends BaseProps<HTMLDivElement> {
  /** Active pinned anchor edges (`top`, `right`, `bottom`, `left`). */
  anchors: ReadonlyArray<AnchorEdge>;
  /** Fired when an anchor arm is toggled. */
  onAnchorsChange: (next: AnchorEdge[]) => void;
  /** Active container dock mode. */
  dock: DockMode;
  /** Fired when dock edge/fill changes. */
  onDockChange: (next: DockMode) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('anchor-dock-selector');
const DOCK_MODES: ReadonlyArray<DockMode> = /*#__PURE__*/ Object.freeze([
  'none',
  'top',
  'bottom',
  'left',
  'right',
  'fill',
]);

function AnchorDockSelectorInner({
  anchors,
  onAnchorsChange,
  dock,
  onDockChange,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: AnchorDockSelectorProps) {
  const override = useComponentOverride('AnchorDockSelector');
  const anchorSet = new Set<AnchorEdge>(anchors);

  const toggleAnchor = (edge: AnchorEdge) => {
    const next = anchorSet.has(edge)
      ? anchors.filter((a) => a !== edge)
      : [...anchors, edge];
    onAnchorsChange(next);
  };

  const merged = mergeProps({
    themeTarget: themeProps('AnchorDockSelector', { dock }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl p-3.5 flex flex-col sm:flex-row items-center gap-4`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Anchor and Dock Selector" {...rest} {...merged}>
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-[11px] font-semibold" style={STYLE_TEXT_SECONDARY}>
          Anchor ({anchors.length > 0 ? anchors.join(', ') : 'none'})
        </span>
        <div className="prism-well relative w-28 h-24 rounded-xl flex items-center justify-center">
          <button
            type="button"
            aria-label="Anchor top"
            aria-pressed={anchorSet.has('top')}
            onClick={() => toggleAnchor('top')}
            className={`prism-focus-prismatic absolute top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-5 rounded-full cursor-pointer ${
              anchorSet.has('top') ? 'prism-btn-primary' : 'prism-btn-secondary'
            }`}
          />
          <button
            type="button"
            aria-label="Anchor bottom"
            aria-pressed={anchorSet.has('bottom')}
            onClick={() => toggleAnchor('bottom')}
            className={`prism-focus-prismatic absolute bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-5 rounded-full cursor-pointer ${
              anchorSet.has('bottom') ? 'prism-btn-primary' : 'prism-btn-secondary'
            }`}
          />
          <button
            type="button"
            aria-label="Anchor left"
            aria-pressed={anchorSet.has('left')}
            onClick={() => toggleAnchor('left')}
            className={`prism-focus-prismatic absolute left-1.5 top-1/2 -translate-y-1/2 w-5 h-2.5 rounded-full cursor-pointer ${
              anchorSet.has('left') ? 'prism-btn-primary' : 'prism-btn-secondary'
            }`}
          />
          <button
            type="button"
            aria-label="Anchor right"
            aria-pressed={anchorSet.has('right')}
            onClick={() => toggleAnchor('right')}
            className={`prism-focus-prismatic absolute right-1.5 top-1/2 -translate-y-1/2 w-5 h-2.5 rounded-full cursor-pointer ${
              anchorSet.has('right') ? 'prism-btn-primary' : 'prism-btn-secondary'
            }`}
          />
          <div className="prism-crystal w-11 h-8 rounded-lg flex items-center justify-center text-[10px] font-mono" style={STYLE_TEXT_PRIMARY}>
            Box
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 flex-1">
        <span className="text-[11px] font-semibold" style={STYLE_TEXT_SECONDARY}>
          Dock ({dock})
        </span>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Dock mode">
          {DOCK_MODES.map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={dock === mode}
              onClick={() => onDockChange(mode)}
              className={`prism-focus-prismatic rounded-full px-2.5 py-1 text-xs capitalize cursor-pointer ${
                dock === mode ? 'prism-btn-primary font-semibold' : 'prism-btn-secondary'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export const AnchorDockSelector = /*#__PURE__*/ memoWithDisplayName(
  AnchorDockSelectorInner,
  'AnchorDockSelector'
);
