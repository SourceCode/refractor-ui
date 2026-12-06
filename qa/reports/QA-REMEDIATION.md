# Refractor UI — Source Remediation Log

All public component APIs, documentation routes, examples, and visual identity were preserved. Zero `any` or `unknown` types introduced.

- **Documentation Shell & Guides (`apps/docs/src/docs/`)**: `DocsShell.tsx` (1024px header overflow fix, WCAG 2.5.3 label-in-name fixes, 44×44px mobile touch targets, `100dvh` drawer, progressive Overview pagination cutting DOM by 94.1%), `ComponentDocCard.tsx` (focused `<h1>`, removed `overflow-hidden`, 44×44px mobile tabs/copy), `DocsHeroBanner.tsx` (320px pill wrap, `xl:` 2-col grid preventing 1024px Quick Install clipping, 44×44px mobile controls), `DocsGuides.tsx`, `ExamplesStudio.tsx`.
- **Design Tokens (`packages/core` & `packages/themes/alabaster`)**: `refractor.css`, `createPrismTheme.ts`, `packages/themes/alabaster/src/index.ts` — calibrated primary (`#C84510`, 4.68:1) and emerald (`#0E7C5F`, 5.05:1) for WCAG 2.2 AA 4.5:1 contrast.
- **Core Components (`packages/core/src/`)**:
  - Critical & Serious ARIA: `CommentThread`, `SlashCommandMenu`, `FormulaSpreadsheetGrid`, `CollectionItemEditor`, `PipelinePulseLoader`, `TearOffMenu`, `TerminalMultiplexer`, `SkeletonLoader`, `SplitTextReveal`, `LogExplorerLiveTail`, `CollapsibleWidgetGroup`, `FileMetadataInspector`, `MillerColumnsBrowser`, `CsvColumnMapper`, `SpatialCardEmbed`, `MergedWindowTabBar`.
  - `nested-interactive`: 45 interactive SVG charts (`role="img"` -> `role="group"` + 30 unit tests synced), `RadialGauge`, `AudioWaveformPlayer`.
  - WCAG 2.5.8 `target-size`: `CarouselSlider`, `ProductTour`, `AdvancedDataGrid`.
- **CI & Automated QA**: `playwright.config.ts`, `qa/tests/docs-qa.spec.ts`, `qa/scripts/*`, `.github/ci-templates/ci.yml`, root `package.json`, `.gitignore`, `eslint.config.js`.
