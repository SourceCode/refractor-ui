# Refractor UI — Performance & Layout Stability Report (Post-Remediation Lab)

> Note: Controlled **laboratory** measurements captured in headless Chromium 153 on localhost against `apps/docs/dist`, NOT real-user field data (CrUX 75th percentile).

## Before vs. After Page Load & Stability

| Route | Cold Load | LCP (Target <= 2500ms) | CLS (Target <= 0.1 / Asp. <= 0.05) | Baseline DOM Nodes | Post-Fix DOM Nodes | Assessment |
|---|---:|---:|---:|---:|---:|---|
| `#/getting-started` | 1191 ms | **312 ms** | **0.0093** | 1590 | **1591** | **PASS** |
| `#/` (Overview) | 1231 ms | **340 ms** | **0.0034** | 55416 | **3272** (-94.1%) | **PASS** |

## Production Bundle Notes
- `dist/assets/index-*.js`: 4,870.84 kB (gzip: 1,187.04 kB). Future enhancement: dynamic `React.lazy()` code-splitting per category module.
