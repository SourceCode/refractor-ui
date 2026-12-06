# Refractor UI — Browser, Viewport, Theme & State Coverage Matrix

## Browser Engine Coverage (Exact Tested Versions)

| Environment | Engine | Type | Version | Status | Notes |
|---|---|---|---|---|---|
| Chromium (Playwright) | Blink | Automated Desktop & Mobile Emulation | `153.0.8010.12` | **Tested** | All 491/491 components, 30 viewports, 15 breakpoints, 6 zoom levels, axe-core, perf |
| Firefox (Playwright) | Gecko | Automated Desktop & Mobile Emulation | `159.0` | **Tested** | 10/10 Playwright QA gate specs (30/30 total suite green) |
| WebKit (Playwright) | WebKit | Automated Desktop & Mobile Emulation | `27.2` | **Tested** | 10/10 Playwright QA gate specs (30/30 total suite green) |
| Native Apple Safari (macOS/iOS) | WebKit | Physical Hardware | — | **Blocked / Unverified** | Windows host environment |
| Physical Android Chrome / iOS Safari | Blink / WebKit | Physical Hardware | — | **Blocked / Unverified** | Native virtual keyboard occlusion & hardware safe-area insets unverified |

## Mandatory Viewport Matrix (30 Viewports Tested)
- **Mobile Portrait (9):** 320×568, 360×640, 360×800, 375×667, 390×844, 393×852, 412×915, 430×932, 440×956
- **Mobile Landscape (4):** 568×320, 667×375, 844×390, 932×430
- **Tablet (6):** 768×1024, 1024×768, 820×1180, 1180×820, 1024×1366, 1366×1024
- **Desktop & Laptop (11):** 1024×768, 1280×800, 1366×768, 1440×900, 1536×864, 1600×900, 1920×1080, 2560×1080, 2560×1440, 3440×1440, 3840×2160
- **Breakpoint Boundaries (15):** 639/640/641, 767/768/769, 1023/1024/1025, 1279/1280/1281, 1535/1536/1537
- **Browser Zoom (6):** 100%, 125%, 150%, 175%, 200%, 400%
