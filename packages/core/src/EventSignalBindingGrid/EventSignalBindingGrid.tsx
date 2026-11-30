'use client';

import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface EventSignalBindingRow {
  readonly eventName: string;
  readonly category: string;
  readonly boundHandler: string;
}

export interface EventSignalBindingGridProps extends BaseProps<HTMLDivElement> {
  /** Component lifecycle and interaction events (`OnClick`, `OnChange`, `OnResize`, etc.). */
  bindings: ReadonlyArray<EventSignalBindingRow>;
  /** Available handler functions listed in the binding dropdowns. */
  availableHandlers: ReadonlyArray<string>;
  /** Fired when an event is bound or unbound. */
  onBindChange: (eventName: string, handlerName: string) => void;
  /** Optional callback to auto-scaffold a new handler function for an event. */
  onScaffoldHandler?: (eventName: string) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('event-signal-binding-grid');

function EventSignalBindingGridInner({
  bindings,
  availableHandlers,
  onBindChange,
  onScaffoldHandler,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: EventSignalBindingGridProps) {
  const override = useComponentOverride('EventSignalBindingGrid');

  const merged = mergeProps({
    themeTarget: themeProps('EventSignalBindingGrid'),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Event and Signal Binding Grid" {...rest} {...merged}>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="border-b prism-well" style={{ borderColor: 'var(--prism-border-divider)' }}>
              <th className="text-left px-3 py-2 font-semibold" style={STYLE_TEXT_SECONDARY}>
                Event / Signal
              </th>
              <th className="text-left px-3 py-2 font-semibold" style={STYLE_TEXT_SECONDARY}>
                Handler Function
              </th>
              {onScaffoldHandler ? (
                <th className="text-right px-3 py-2 font-semibold" style={STYLE_TEXT_SECONDARY}>
                  Action
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {bindings.map((row) => (
              <tr
                key={row.eventName}
                className="border-b"
                style={{ borderColor: 'var(--prism-border-divider)' }}
              >
                <td className="px-3 py-1.5 font-mono font-medium" style={STYLE_TEXT_PRIMARY}>
                  {row.eventName}
                  <span className="ml-1.5 text-[10px] font-sans opacity-70" style={STYLE_TEXT_SECONDARY}>
                    {row.category}
                  </span>
                </td>
                <td className="px-3 py-1.5">
                  <select
                    aria-label={`${row.eventName} handler`}
                    value={row.boundHandler}
                    onChange={(e) => onBindChange(row.eventName, e.target.value)}
                    className="prism-crystal prism-focus-prismatic w-full rounded-lg px-2 py-1 text-xs font-mono cursor-pointer"
                    style={STYLE_TEXT_PRIMARY}
                  >
                    <option value="">(None)</option>
                    {availableHandlers.map((fn) => (
                      <option key={fn} value={fn}>
                        {fn}
                      </option>
                    ))}
                  </select>
                </td>
                {onScaffoldHandler ? (
                  <td className="px-3 py-1.5 text-right">
                    <button
                      type="button"
                      onClick={() => onScaffoldHandler(row.eventName)}
                      className="prism-btn-secondary prism-focus-prismatic rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer"
                    >
                      Scaffold
                    </button>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const EventSignalBindingGrid = /*#__PURE__*/ memoWithDisplayName(
  EventSignalBindingGridInner,
  'EventSignalBindingGrid'
);
