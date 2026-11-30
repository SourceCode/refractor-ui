'use client';

import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface NonVisualComponentItem {
  readonly id: string;
  readonly name: string;
  readonly typeName: string;
}

type ComponentTrayShelfBaseProps = Omit<BaseProps<HTMLDivElement>, 'onSelect'>;

export interface ComponentTrayShelfProps extends ComponentTrayShelfBaseProps {
  /** Non-visual runtime components docked beneath the visual designer (e.g. Timer, DataAdapter). */
  components: ReadonlyArray<NonVisualComponentItem>;
  /** Currently selected component id. */
  selectedId?: string;
  /** Callback fired when a non-visual component is clicked for inspection. */
  onSelect?: (id: string) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('component-tray-shelf');

function ComponentTrayShelfInner({
  components,
  selectedId,
  onSelect,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ComponentTrayShelfProps) {
  const override = useComponentOverride('ComponentTrayShelf');

  const merged = mergeProps({
    themeTarget: themeProps('ComponentTrayShelf', { count: components.length }),
    baseClassName: `${ROOT_CLASS} prism-well rounded-2xl px-3 py-2.5 flex flex-wrap items-center gap-2 border-t`,
    overrideClassName: override?.className,
    userClassName: className,
    baseStyle: { borderColor: 'var(--prism-border-divider)' },
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Non-Visual Component Tray" {...rest} {...merged}>
      <span className="text-[11px] font-semibold uppercase tracking-wide mr-1" style={STYLE_TEXT_SECONDARY}>
        Component Tray
      </span>
      {components.map((comp) => {
        const isSelected = comp.id === selectedId;
        return (
          <button
            key={comp.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect?.(comp.id)}
            className={`prism-focus-prismatic rounded-xl px-3 py-1.5 text-xs flex items-center gap-2 cursor-pointer ${
              isSelected ? 'prism-btn-primary font-semibold' : 'prism-crystal'
            }`}
            style={isSelected ? undefined : STYLE_TEXT_PRIMARY}
          >
            <span>{comp.name}</span>
            <span className="text-[10px] font-mono opacity-75">{comp.typeName}</span>
          </button>
        );
      })}
    </div>
  );
}

export const ComponentTrayShelf = /*#__PURE__*/ memoWithDisplayName(
  ComponentTrayShelfInner,
  'ComponentTrayShelf'
);
