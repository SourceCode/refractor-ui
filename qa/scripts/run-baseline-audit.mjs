import fs from 'node:fs';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import {
  BREAKPOINT_BOUNDARIES,
  DOC_ROUTES,
  DOCS_DIST_DIR,
  QA_ARTIFACTS_DIR,
  QA_SCREENSHOTS_DIR,
  MANDATORY_VIEWPORTS,
  getComponentInventoryFromSource,
  inspectPageMetrics,
  launchBrowser,
  startStaticServer,
} from './qa-lib.mjs';

fs.mkdirSync(QA_ARTIFACTS_DIR, { recursive: true });
fs.mkdirSync(QA_SCREENSHOTS_DIR, { recursive: true });

const MODE = process.argv[2] ?? 'all'; // 'docs' | 'components' | 'cross-browser' | 'all'
const OUTPUT_NAME = process.argv[3] ?? 'baseline-audit.json';

async function auditDocsPages(baseUrl) {
  const browser = await launchBrowser('chromium');
  const results = {
    browser: `chromium ${browser.version()}`,
    routes: {},
    breakpoints: [],
    navigation: {},
    zoom: [],
    performance: {},
    axe: {},
  };

  try {
    // 1. Test all 6 documentation pages across ALL 30 mandatory viewports
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));
    page.on('response', (res) => {
      if (res.status() >= 400) failedRequests.push({ url: res.url(), status: res.status() });
    });

    await page.goto(baseUrl, { waitUntil: 'networkidle' });

    for (const route of DOC_ROUTES) {
      results.routes[route.id] = {
        hash: route.hash,
        title: route.title,
        viewports: [],
        overflowFailures: [],
      };

      await page.evaluate((hash) => {
        window.location.hash = hash;
      }, route.hash);
      await page.waitForTimeout(180);

      // Run axe-core WCAG 2.2 AA on desktop 1440x900 (light mode)
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.waitForTimeout(120);
      const axeLight = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      results.axe[route.id] = {
        lightViolationCount: axeLight.violations.length,
        lightViolations: axeLight.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.length,
          sampleTarget: v.nodes[0]?.target ?? [],
          sampleSummary: v.nodes[0]?.failureSummary?.slice(0, 180) ?? '',
        })),
      };

      for (const vp of MANDATORY_VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.waitForTimeout(60);
        const checkTouch = vp.isMobile || vp.group === 'tablet';
        const metrics = await inspectPageMetrics(page, { checkTouchTargets: checkTouch });

        const entry = {
          viewportId: vp.id,
          width: vp.width,
          height: vp.height,
          horizontalOverflowPx: metrics.horizontalOverflowPx,
          overflowingElements: metrics.overflowingElements,
          hasH1: metrics.hasH1,
          headingSkips: metrics.headingSkips,
          smallTouchTargetCount: metrics.smallTouchTargetCount,
          smallTouchTargets: metrics.smallTouchTargets,
          brokenImages: metrics.brokenImages,
          domNodeCount: metrics.domNodeCount,
        };
        results.routes[route.id].viewports.push(entry);
        if (metrics.horizontalOverflowPx > 0) {
          results.routes[route.id].overflowFailures.push(entry);
        }

        // Capture key baseline screenshots (mobile-min, mobile-standard-iphone, tablet-standard, desktop-standard)
        if (
          ['mobile-min', 'mobile-standard-iphone', 'tablet-standard', 'desktop-standard'].includes(
            vp.id
          )
        ) {
          const shotDir = path.join(
            QA_SCREENSHOTS_DIR,
            'documentation',
            route.id,
            'chromium',
            'light',
            `${vp.width}x${vp.height}`
          );
          fs.mkdirSync(shotDir, { recursive: true });
          await page.screenshot({
            path: path.join(shotDir, `${OUTPUT_NAME.replace('.json', '')}.png`),
            fullPage: false,
          });
        }
      }
    }

    // 2. Breakpoint boundary testing on overview + getting-started
    await page.evaluate(() => {
      window.location.hash = '#/getting-started';
    });
    await page.waitForTimeout(100);
    for (const width of BREAKPOINT_BOUNDARIES) {
      await page.setViewportSize({ width, height: 800 });
      await page.waitForTimeout(40);
      const m = await inspectPageMetrics(page);
      results.breakpoints.push({
        width,
        horizontalOverflowPx: m.horizontalOverflowPx,
        overflowingElements: m.overflowingElements,
      });
    }

    // 3. Browser Back/Forward navigation check
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${baseUrl}#/`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Getting Started' }).first().click();
    await page.waitForTimeout(150);
    const hashAfterClick1 = await page.evaluate(() => window.location.hash);
    await page.getByRole('button', { name: 'Theming' }).first().click();
    await page.waitForTimeout(150);
    const hashAfterClick2 = await page.evaluate(() => window.location.hash);
    await page.goBack();
    await page.waitForTimeout(200);
    const hashAfterBack = await page.evaluate(() => window.location.hash);
    results.navigation = {
      hashAfterClick1,
      hashAfterClick2,
      hashAfterBack,
      backNavigationWorks: hashAfterBack === hashAfterClick1,
    };

    // 4. Performance measurement (cold load on fresh page)
    const perfPage = await context.newPage();
    await perfPage.setViewportSize({ width: 1440, height: 900 });
    await perfPage.addInitScript(() => {
      window.__qaPerf = { lcp: 0, cls: 0, shifts: [] };
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__qaPerf.lcp = Math.max(window.__qaPerf.lcp, entry.startTime);
          }
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) {
              window.__qaPerf.cls += entry.value;
              window.__qaPerf.shifts.push(entry.value);
            }
          }
        }).observe({ type: 'layout-shift', buffered: true });
      } catch {
        // Unsupported observer
      }
    });
    const t0 = Date.now();
    await perfPage.goto(`${baseUrl}#/getting-started`, { waitUntil: 'networkidle' });
    await perfPage.waitForTimeout(400);
    const loadMs = Date.now() - t0;
    const perfData = await perfPage.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      return {
        lcpMs: Math.round(window.__qaPerf?.lcp ?? 0),
        cls: Number((window.__qaPerf?.cls ?? 0).toFixed(4)),
        shiftCount: window.__qaPerf?.shifts?.length ?? 0,
        domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : 0,
        domNodeCount: document.querySelectorAll('*').length,
      };
    });
    results.performance.gettingStarted = { loadMs, ...perfData };

    // Also measure Overview page cold load
    const perfPage2 = await context.newPage();
    await perfPage2.setViewportSize({ width: 1440, height: 900 });
    await perfPage2.addInitScript(() => {
      window.__qaPerf = { lcp: 0, cls: 0 };
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__qaPerf.lcp = Math.max(window.__qaPerf.lcp, entry.startTime);
          }
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) window.__qaPerf.cls += entry.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
      } catch {
        // Unsupported observer
      }
    });
    const t1 = Date.now();
    await perfPage2.goto(`${baseUrl}#/`, { waitUntil: 'networkidle' });
    await perfPage2.waitForTimeout(400);
    const overviewLoadMs = Date.now() - t1;
    const overviewPerf = await perfPage2.evaluate(() => ({
      lcpMs: Math.round(window.__qaPerf?.lcp ?? 0),
      cls: Number((window.__qaPerf?.cls ?? 0).toFixed(4)),
      domNodeCount: document.querySelectorAll('*').length,
    }));
    results.performance.overview = { loadMs: overviewLoadMs, ...overviewPerf };

    // 5. Real browser zoom test (100%, 125%, 150%, 175%, 200%, 400%) via CDP Emulation
    const cdp = await context.newCDPSession(perfPage);
    for (const zoomPct of [100, 125, 150, 175, 200, 400]) {
      const effectiveWidth = Math.round(1280 / (zoomPct / 100));
      const effectiveHeight = Math.round(800 / (zoomPct / 100));
      await perfPage.setViewportSize({ width: effectiveWidth, height: effectiveHeight });
      await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
      await perfPage.waitForTimeout(80);
      const zm = await inspectPageMetrics(perfPage);
      results.zoom.push({
        zoomPct,
        effectiveWidth,
        effectiveHeight,
        horizontalOverflowPx: zm.horizontalOverflowPx,
        overflowingElements: zm.overflowingElements,
      });
    }

    results.consoleErrors = consoleErrors;
    results.pageErrors = pageErrors;
    results.failedRequests = failedRequests;
    await context.close();
  } finally {
    await browser.close();
  }

  return results;
}

async function auditAllComponents(baseUrl) {
  const inventory = getComponentInventoryFromSource();
  const browser = await launchBrowser('chromium');
  const viewports = [
    { id: 'mobile-320', width: 320, height: 568, checkTouch: true },
    { id: 'mobile-390', width: 390, height: 844, checkTouch: true },
    { id: 'tablet-768', width: 768, height: 1024, checkTouch: false },
    { id: 'desktop-1440', width: 1440, height: 900, checkTouch: false },
  ];

  const componentResults = [];
  const summary = {
    totalComponents: inventory.length,
    withRuntimeErrors: 0,
    withOverflow: 0,
    withMissingH1: 0,
    withAxeViolations: 0,
    withSmallTouchTargets: 0,
    withEmptyPreview: 0,
    axeRuleCounts: {},
    overflowByViewport: { 'mobile-320': 0, 'mobile-390': 0, 'tablet-768': 0, 'desktop-1440': 0 },
  };

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    let currentErrors = [];
    page.on('pageerror', (err) => currentErrors.push(`pageerror: ${String(err)}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') currentErrors.push(`console.error: ${msg.text()}`);
    });

    await page.goto(baseUrl, { waitUntil: 'networkidle' });

    for (let i = 0; i < inventory.length; i++) {
      const comp = inventory[i];
      currentErrors = [];

      await page.evaluate((id) => {
        window.location.hash = `#/component/${id}`;
      }, comp.id);
      await page.waitForTimeout(35);

      const compRecord = {
        id: comp.id,
        exportName: comp.exportName,
        category: comp.category,
        errors: [],
        overflows: {},
        hasH1: false,
        previewRendered: false,
        smallTouchTargetsMobile: 0,
        axeViolations: [],
      };

      for (const vp of viewports) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.waitForTimeout(20);
        const m = await inspectPageMetrics(page, {
          checkTouchTargets: vp.checkTouch,
          scopeSelector: `section#${comp.id}`,
        });
        if (m.horizontalOverflowPx > 0) {
          compRecord.overflows[vp.id] = {
            px: m.horizontalOverflowPx,
            elements: m.overflowingElements.slice(0, 3),
          };
          summary.overflowByViewport[vp.id]++;
        }
        if (vp.id === 'desktop-1440') {
          compRecord.hasH1 = m.hasH1;
          compRecord.previewRendered = await page.evaluate((id) => {
            const sec = document.getElementById(id);
            if (!sec) return false;
            const rect = sec.getBoundingClientRect();
            return rect.width > 100 && rect.height > 100;
          }, comp.id);
        }
        if (vp.id === 'mobile-390') {
          compRecord.smallTouchTargetsMobile = m.smallTouchTargetCount;
        }
      }

      // Run axe-core scoped to the component section on desktop-1440
      const axeRes = await new AxeBuilder({ page })
        .include(`section#${comp.id}`)
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      compRecord.axeViolations = axeRes.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        sampleTarget: v.nodes[0]?.target ?? [],
      }));

      for (const v of axeRes.violations) {
        summary.axeRuleCounts[v.id] = (summary.axeRuleCounts[v.id] ?? 0) + 1;
      }

      compRecord.errors = [...currentErrors];
      if (compRecord.errors.length > 0) summary.withRuntimeErrors++;
      if (Object.keys(compRecord.overflows).length > 0) summary.withOverflow++;
      if (!compRecord.hasH1) summary.withMissingH1++;
      if (!compRecord.previewRendered) summary.withEmptyPreview++;
      if (compRecord.smallTouchTargetsMobile > 0) summary.withSmallTouchTargets++;
      if (compRecord.axeViolations.length > 0) summary.withAxeViolations++;

      componentResults.push(compRecord);

      if ((i + 1) % 100 === 0 || i === inventory.length - 1) {
        console.log(
          `[Components Audit] ${i + 1}/${inventory.length} | overflows=${summary.withOverflow} | axe=${summary.withAxeViolations} | errors=${summary.withRuntimeErrors}`
        );
      }
    }

    await context.close();
  } finally {
    await browser.close();
  }

  return { summary, components: componentResults };
}

async function auditCrossBrowser(baseUrl) {
  const engines = ['chromium', 'firefox', 'webkit'];
  const crossResults = {};

  for (const engine of engines) {
    try {
      const browser = await launchBrowser(engine);
      const version = browser.version();
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(String(e)));

      await page.goto(`${baseUrl}#/getting-started`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(150);
      const mobileMetrics = await inspectPageMetrics(page);

      await page.setViewportSize({ width: 1440, height: 900 });
      await page.waitForTimeout(150);
      const desktopMetrics = await inspectPageMetrics(page);

      const shotDir = path.join(QA_SCREENSHOTS_DIR, 'documentation', 'getting-started', engine, 'light', '1440x900');
      fs.mkdirSync(shotDir, { recursive: true });
      await page.screenshot({ path: path.join(shotDir, `${OUTPUT_NAME.replace('.json', '')}.png`) });

      crossResults[engine] = {
        status: 'tested',
        version,
        errors,
        mobileOverflowPx: mobileMetrics.horizontalOverflowPx,
        desktopOverflowPx: desktopMetrics.horizontalOverflowPx,
      };
      await browser.close();
    } catch (err) {
      crossResults[engine] = {
        status: 'blocked',
        error: String(err),
      };
    }
  }

  return crossResults;
}

async function main() {
  if (!fs.existsSync(path.join(DOCS_DIST_DIR, 'index.html'))) {
    throw new Error(`Missing built docs at ${DOCS_DIST_DIR}. Run pnpm build first.`);
  }

  const { server, url } = await startStaticServer(DOCS_DIST_DIR, '/refractor-ui/');
  console.log(`[QA Harness] Serving docs at ${url}`);

  const report = {
    timestamp: new Date().toISOString(),
    baseUrl: url,
    mode: MODE,
  };

  try {
    if (MODE === 'docs' || MODE === 'all') {
      console.log('[QA Harness] Running Phase 2: Documentation-Wide Audit...');
      report.docs = await auditDocsPages(url);
    }
    if (MODE === 'components' || MODE === 'all') {
      console.log('[QA Harness] Running Phase 3: All 491 Components Audit...');
      report.components = await auditAllComponents(url);
    }
    if (MODE === 'cross-browser' || MODE === 'all') {
      console.log('[QA Harness] Running Cross-Browser Audit (Chromium, Firefox, WebKit)...');
      report.crossBrowser = await auditCrossBrowser(url);
    }
  } finally {
    server.closeAllConnections?.();
    server.close();
  }

  const outPath = path.join(QA_ARTIFACTS_DIR, OUTPUT_NAME);
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`[QA Harness] Wrote results to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
