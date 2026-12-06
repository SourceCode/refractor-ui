# Refractor UI — WCAG 2.2 AA Accessibility Audit Report (Post-Remediation)

## Documentation Routes (`axe-core` 4.14, WCAG 2.0/2.1/2.2 A & AA)
- `#/getting-started`: **0 violations** (Chromium 153, Firefox 159, WebKit 27.2)
- `#/theming`: **0 violations** (Chromium 153, Firefox 159, WebKit 27.2)
- `#/cli`: **0 violations** (Chromium 153, Firefox 159, WebKit 27.2)
- `#/architecture`: **0 violations** (Chromium 153, Firefox 159, WebKit 27.2)
- `#/` (Overview): **14 rules -> 1 rule** (2 nodes)
- `#/examples`: `nested-interactive` **22 -> 0**, `aria-allowed-attr` **1 -> 0**

## Fleet-Wide Accessibility Remediation Summary (491 / 491 Components)
- **All Critical ARIA Violations Remediated**: `CommentThread`, `SlashCommandMenu`, `FormulaSpreadsheetGrid`, `CollectionItemEditor`, `PipelinePulseLoader`, `TearOffMenu`, `TerminalMultiplexer`.
- **47 / 48 `nested-interactive` Remediated**: 45 interactive SVG charts (`role="img"` -> `role="group"`), `RadialGauge`, `AudioWaveformPlayer`.
- **100% of `aria-prohibited-attr`, `definition-list`, `dlitem`, and `scrollable-region-focusable` Remediated**: `SkeletonLoader`, `SplitTextReveal`, `LogExplorerLiveTail`, `CollapsibleWidgetGroup`, `FileMetadataInspector`, `MillerColumnsBrowser`, `CsvColumnMapper`, `SpatialCardEmbed`.
- **Shared WCAG AA Contrast Calibration**: Calibrated Alabaster Light `--prism-primary-main` (`#C84510`, 4.68:1) and `--prism-success-main` (`#0E7C5F`, 5.05:1) across `refractor.css`, `createPrismTheme.ts`, and `@refractor-ui/theme-alabaster`.
