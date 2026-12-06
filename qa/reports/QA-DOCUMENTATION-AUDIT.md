# Refractor UI — Documentation Website Quality Audit (Before vs. After)

| Route | Baseline Overflows (30 vp) | Post-Fix Overflows (30 vp) | Baseline Axe Rules | Post-Fix Axe Rules | Baseline DOM Nodes | Post-Fix DOM Nodes | Console/Net Errors |
|---|---:|---:|---:|---:|---:|---:|---:|
| `#/` (Overview & Catalog) | 3 | **1** | 14 | **1** | 55434 | **3272** | 0 |
| `#/getting-started` (Getting Started) | 3 | **0** | 1 | **0** | 1590 | **1591** | 0 |
| `#/theming` (Theming & Colors) | 3 | **0** | 1 | **0** | 2614 | **2615** | 0 |
| `#/cli` (CLI & Swizzle) | 3 | **0** | 1 | **0** | 1563 | **1564** | 0 |
| `#/architecture` (Architecture & Security) | 3 | **0** | 1 | **0** | 1666 | **1667** | 0 |
| `#/examples` (Examples Studio) | 3 | **0** | 8 | **6** | 12869 | **12872** | 0 |

## Breakpoints & Zoom (Post-Remediation)
- Breakpoint boundaries (15 widths): **0 overflows**.
- Browser zoom (100%, 125%, 150%, 175%, 200%, 400%): **0 overflows**.
- Cross-browser Playwright QA Gate (`pnpm qa:e2e:all`): **30 / 30 passed** in **38.6s** across Chromium 153, Firefox 159, and WebKit 27.2.