'use client';

import type { BaseProps } from '../BaseProps';
import { stableClassName } from '../naming';
import { useComponentOverride } from '../theme/PrismThemeProvider';
import { memoWithDisplayName } from '../utils/memo';
import { mergeProps } from '../utils/mergeProps';
import { STYLE_TEXT_PRIMARY, STYLE_TEXT_SECONDARY } from '../utils/styles';
import { themeProps } from '../utils/themeProps';

export interface ConfigurationScopeBarProps extends BaseProps<HTMLDivElement> {
  /** Available build configurations (default: `['Active(Debug)', 'Debug', 'Release', 'All Configurations']`). */
  configurations?: ReadonlyArray<string>;
  /** Currently selected build configuration. */
  configuration: string;
  /** Callback invoked when build configuration changes. */
  onConfigurationChange: (configuration: string) => void;
  /** Available target platforms (default: `['Active(x64)', 'Win32', 'x64', 'ARM64', 'All Platforms']`). */
  platforms?: ReadonlyArray<string>;
  /** Currently selected target platform. */
  platform: string;
  /** Callback invoked when target platform changes. */
  onPlatformChange: (platform: string) => void;
  /** Optional callback for the Configuration Manager button. */
  onOpenManager?: () => void;
}

const ROOT_CLASS = /*#__PURE__*/ stableClassName('configuration-scope-bar');
const DEFAULT_CONFIGS: ReadonlyArray<string> = /*#__PURE__*/ Object.freeze([
  'Active(Debug)',
  'Debug',
  'Release',
  'All Configurations',
]);
const DEFAULT_PLATFORMS: ReadonlyArray<string> = /*#__PURE__*/ Object.freeze([
  'Active(x64)',
  'Win32',
  'x64',
  'ARM64',
  'All Platforms',
]);

function ConfigurationScopeBarInner({
  configurations = DEFAULT_CONFIGS,
  configuration,
  onConfigurationChange,
  platforms = DEFAULT_PLATFORMS,
  platform,
  onPlatformChange,
  onOpenManager,
  className,
  style,
  xstyle,
  ref,
  ...rest
}: ConfigurationScopeBarProps) {
  const override = useComponentOverride('ConfigurationScopeBar');

  const merged = mergeProps({
    themeTarget: themeProps('ConfigurationScopeBar', { configuration, platform }),
    baseClassName: `${ROOT_CLASS} prism-well rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-3`,
    overrideClassName: override?.className,
    userClassName: className,
    overrideStyle: override?.style,
    xstyle,
    userStyle: style,
  });

  return (
    <div ref={ref} role="region" aria-label="Configuration and Platform Scope" {...rest} {...merged}>
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex items-center gap-1.5 text-xs" style={STYLE_TEXT_SECONDARY}>
          <span className="font-medium">Configuration:</span>
          <select
            aria-label="Configuration"
            value={configuration}
            onChange={(e) => onConfigurationChange(e.target.value)}
            className="prism-crystal prism-focus-prismatic rounded-lg px-2 py-1 text-xs font-medium cursor-pointer"
            style={STYLE_TEXT_PRIMARY}
          >
            {configurations.map((cfg) => (
              <option key={cfg} value={cfg}>
                {cfg}
              </option>
            ))}
          </select>
        </label>

        <label className="inline-flex items-center gap-1.5 text-xs" style={STYLE_TEXT_SECONDARY}>
          <span className="font-medium">Platform:</span>
          <select
            aria-label="Platform"
            value={platform}
            onChange={(e) => onPlatformChange(e.target.value)}
            className="prism-crystal prism-focus-prismatic rounded-lg px-2 py-1 text-xs font-medium cursor-pointer"
            style={STYLE_TEXT_PRIMARY}
          >
            {platforms.map((plat) => (
              <option key={plat} value={plat}>
                {plat}
              </option>
            ))}
          </select>
        </label>
      </div>

      {onOpenManager ? (
        <button
          type="button"
          onClick={onOpenManager}
          className="prism-btn-secondary prism-focus-prismatic rounded-full px-3 py-1 text-xs font-medium cursor-pointer"
        >
          Configuration Manager…
        </button>
      ) : null}
    </div>
  );
}

export const ConfigurationScopeBar = /*#__PURE__*/ memoWithDisplayName(
  ConfigurationScopeBarInner,
  'ConfigurationScopeBar'
);
