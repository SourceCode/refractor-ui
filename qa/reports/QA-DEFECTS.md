# Refractor UI — Verified Defect Ledger

| ID | Severity | Scope / Component | Root Cause Category | Summary | Status |
|---|---|---|---|---|---|
| QA-001 | **P1 — High** | All 6 Docs Routes (`DocsShell.tsx`) | Documentation layout infrastructure | 31–32px horizontal overflow at `1024px`–`1055px` (`lg`) and `125%` zoom | **Fixed & Verified (3 browsers)** |
| QA-002 | **P1 — High** | All 6 Docs Routes (`DocsShell.tsx`) | Accessibility implementation | WCAG 2.5.3 `label-content-name-mismatch` on Search, Grid, Obsidian/Alabaster controls | **Fixed & Verified (0 axe on guides)** |
| QA-003 | **P1 — High** | `CommentThread`, `SlashCommandMenu` | Accessibility implementation | Critical `aria-allowed-attr` on `<textarea>` without `role="combobox"` | **Fixed & Verified (Playwright + Vitest)** |
| QA-004 | **P1 — High** | `FormulaSpreadsheetGrid` | Accessibility implementation | Critical `aria-allowed-attr` (`aria-selected` -> `aria-pressed` on 24 cell buttons) | **Fixed & Verified (Playwright + Vitest)** |
| QA-005 | **P1 — High** | `CollectionItemEditor` | Accessibility implementation | Critical `aria-required-children`, `aria-required-parent`, `listitem` | **Fixed & Verified (Playwright + Vitest)** |
| QA-006 | **P1 — High** | `PipelinePulseLoader` | Accessibility implementation | Critical `button-name` on completed/error icon-only stage buttons | **Fixed & Verified (Playwright + Vitest)** |
| QA-007 | **P1 — High** | `TearOffMenu` | Accessibility implementation | Critical `aria-required-children` (scoped `role="menu"` to menu items) | **Fixed & Verified (Playwright + Vitest)** |
| QA-008 | **P1 — High** | `TerminalMultiplexer` | Accessibility implementation | Critical `aria-valid-attr-value` (guarded `aria-controls` to active mounted panel) | **Fixed & Verified (Playwright + Vitest)** |
| QA-009 | **P2 — Medium** | `ComponentDocCard.tsx` (all 491 routes) | Documentation layout infrastructure | Missing `<h1>` on focused component views, `overflow-hidden` clipping, `h-8` mobile tabs | **Fixed & Verified (3 browsers)** |
| QA-010 | **P2 — Medium** | `DocsShell`, `DocsHeroBanner`, `DocsGuides`, `ExamplesStudio` | Mobile ergonomics / responsive | 44×44px mobile touch targets, `100dvh` drawer, 320px pill wrap, 1024px Hero grid, dangling middots | **Fixed & Verified** |
| QA-011 | **P2 — Medium** | `SkeletonLoader`, `SplitTextReveal`, `LogExplorerLiveTail`, `CollapsibleWidgetGroup` | Accessibility implementation | Serious `aria-prohibited-attr` (`aria-label` on generic container without role) | **Fixed & Verified** |
| QA-012 | **P2 — Medium** | `FileMetadataInspector` | Accessibility implementation | Serious `definition-list` & `dlitem` (flattened `<dt>` inside `<dl>`) | **Fixed & Verified** |
| QA-013 | **P2 — Medium** | `MillerColumnsBrowser`, `CsvColumnMapper`, `SpatialCardEmbed` | Accessibility implementation | Serious `scrollable-region-focusable` (added `tabIndex={0}`) | **Fixed & Verified** |
| QA-014 | **P2 — Medium** | `MergedWindowTabBar` | Accessibility implementation | Serious `label-content-name-mismatch` on `New Tab` button | **Fixed & Verified** |
| QA-015 | **P2 — Medium** | `#/` Overview (`DocsShell.tsx`) | Performance / DOM complexity | Reduced Overview DOM from **55,416 -> 3,272 nodes** (94.1% reduction) via progressive category pagination | **Fixed & Verified (LCP 340ms, CLS 0.0034)** |
| QA-016 | **P2 — Medium** | 47 of 48 Chart / Media Components | Accessibility implementation | Serious `nested-interactive` (45 SVG charts `role="img"` -> `role="group"`, `RadialGauge`, `AudioWaveformPlayer`) | **Fixed & Verified** (`WindowSwitcherOverlay` close-in-option remains open) |
| QA-018 | **P2 — Medium** | Alabaster Light Primary & Emerald Tokens (`refractor.css`, `createPrismTheme.ts`, `alabaster`) | Design tokens / contrast | Calibrated `--prism-primary-main` (`#C84510`, 4.68:1) and `--prism-success-main` (`#0E7C5F`, 5.05:1) for WCAG AA 4.5:1 contrast | **Fixed & Verified** |
| QA-019 | **P2 — Medium** | `CarouselSlider`, `ProductTour`, `AdvancedDataGrid` (+ micro-controls) | Interaction ergonomics | Upgraded pagination dots & grid column actions to `>= 24×24px` WCAG 2.5.8 target size | **Partially Fixed** (remaining micro-controls tracked) |
| QA-017 | **P3 — Low/Med** | Remaining `label-content-name-mismatch` across secondary component demos | Accessibility implementation | Explicit `aria-label` on select secondary component demo buttons diverges from visible text | **Open** |
