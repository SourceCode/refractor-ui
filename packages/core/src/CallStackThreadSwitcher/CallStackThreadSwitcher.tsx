'use client';

import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface CallStackFrameItem {
  readonly id: string;
  readonly fnName: string;
  readonly file: string;
  readonly line: number;
  readonly moduleName?: string;
}

export interface DebugThreadEntry {
  readonly id: string;
  readonly name: string;
  readonly state: 'running' | 'paused' | 'blocked';
  readonly frames: ReadonlyArray<CallStackFrameItem>;
}

export interface CallStackThreadSwitcherProps extends BaseProps<HTMLDivElement> {
  /** Active runtime threads and their execution call stacks. */
  threads: ReadonlyArray<DebugThreadEntry>;
  /** Active thread id. */
  activeThreadId: string;
  /** Fired when user switches active thread. */
  onThreadChange: (threadId: string) => void;
  /** Currently selected frame id. */
  activeFrameId?: string;
  /** Fired when user selects a stack frame to jump to its source line. */
  onSelectFrame?: (frame: CallStackFrameItem) => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('call-stack-thread-switcher');

function CallStackThreadSwitcherInner({
  threads,
  activeThreadId,
  onThreadChange,
  activeFrameId,
  onSelectFrame,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: CallStackThreadSwitcherProps) {
  const override = useComponentOverride('CallStackThreadSwitcher');
  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0];

  const merged = mergeProps({
    themeTarget: themeProps('CallStackThreadSwitcher', {
      threadState: activeThread?.state ?? 'paused',
    }),
    baseClassName: `${ROOT_CLASS} prism-slab rounded-2xl overflow-hidden flex flex-col`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Call Stack and Thread Switcher" {...rest} {...merged}>
      <div
        className="px-3.5 py-2 border-b flex flex-wrap items-center justify-between gap-2"
        style={{ borderColor: 'var(--prism-border-divider)' }}
      >
        <span className="text-xs font-semibold" style={STYLE_TEXT_PRIMARY}>
          Call Stack
        </span>
        <select
          aria-label="Active debug thread"
          value={activeThread?.id ?? ''}
          onChange={(e) => onThreadChange(e.target.value)}
          className="prism-crystal prism-focus-prismatic rounded-lg px-2 py-1 text-xs font-mono cursor-pointer"
          style={STYLE_TEXT_PRIMARY}
        >
          {threads.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} [{t.state}]
            </option>
          ))}
        </select>
      </div>

      <ol className="p-2 space-y-1 max-h-[220px] overflow-y-auto" aria-label="Execution frames">
        {(activeThread?.frames ?? []).map((frame, idx) => {
          const isCurrent = frame.id === activeFrameId || (!activeFrameId && idx === 0);
          return (
            <li key={frame.id}>
              <button
                type="button"
                aria-current={isCurrent ? 'location' : undefined}
                onClick={() => onSelectFrame?.(frame)}
                className={`prism-focus-prismatic w-full rounded-xl px-3 py-1.5 text-left text-xs flex flex-wrap items-center justify-between gap-2 cursor-pointer ${
                  isCurrent ? 'prism-btn-primary font-semibold' : 'prism-well'
                }`}
                style={isCurrent ? undefined : STYLE_TEXT_PRIMARY}
              >
                <span className="font-mono truncate">
                  #{idx} {frame.fnName}
                </span>
                <span className="font-mono text-[11px] opacity-80">
                  {frame.file}:{frame.line}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export const CallStackThreadSwitcher = /*#__PURE__*/ memoWithDisplayName(
  CallStackThreadSwitcherInner,
  'CallStackThreadSwitcher'
);
