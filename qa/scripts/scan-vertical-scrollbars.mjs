import fs from 'node:fs';
import path from 'node:path';
import {
  DOCS_DIST_DIR,
  QA_ARTIFACTS_DIR,
  getComponentInventoryFromSource,
  launchBrowser,
  startStaticServer,
} from './qa-lib.mjs';

async function findVerticalScrollbars(page, rootSelector) {
  return await page.evaluate((sel) => {
    const root = sel ? document.querySelector(sel) : document.querySelector('main');
    if (!root) return [];
    const candidates = [root, ...root.querySelectorAll('*')];
    const hits = [];
    for (const el of candidates) {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const oy = style.overflowY;
      if (oy !== 'auto' && oy !== 'scroll') continue;
      // Check if it actually has vertical overflow requiring a vertical scrollbar
      const diff = el.scrollHeight - el.clientHeight;
      if (diff > 2 && el.clientHeight > 0) {
        hits.push({
          tag: el.tagName.toLowerCase(),
          role: el.getAttribute('role') || null,
          testId: el.getAttribute('data-testid') || null,
          ariaLabel: el.getAttribute('aria-label') || null,
          className: typeof el.className === 'string' ? el.className.slice(0, 140) : '',
          clientHeight: el.clientHeight,
          scrollHeight: el.scrollHeight,
          overflowDiff: diff,
          overflowX: style.overflowX,
          overflowY: oy,
          isPreviewWrapper:
            typeof el.className === 'string' &&
            (el.className.includes('prism-studio-surface') ||
              el.className.includes('prism-studio-grid')),
        });
      }
    }
    return hits;
  }, rootSelector);
}

async function main() {
  const inventory = getComponentInventoryFromSource();
  const { server, url } = await startStaticServer(DOCS_DIST_DIR, '/refractor-ui/');
  const browser = await launchBrowser('chromium');

  const report = {
    componentsInitial: [],
    componentsAfterOpen: [],
    examples: [],
    specimenBoard: [],
  };

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(200);

    // 1. Check ReferenceSpecimenBoard on Overview
    report.specimenBoard = await findVerticalScrollbars(page, 'main');

    // 2. Check all 491 components (initial + after clicking popup/dropdown/accordion triggers)
    for (let i = 0; i < inventory.length; i++) {
      const comp = inventory[i];
      await page.evaluate((id) => {
        window.location.hash = `#/component/${id}`;
      }, comp.id);
      await page.waitForTimeout(25);

      const sel = `section#${comp.id}`;
      const initialHits = await findVerticalScrollbars(page, sel);
      if (initialHits.length > 0) {
        report.componentsInitial.push({
          id: comp.id,
          exportName: comp.exportName,
          hits: initialHits,
        });
      }

      // Click up to 3 collapsed popup/menu/combobox/popover triggers inside the component preview
      const openedAny = await page.evaluate((rootSel) => {
        const sec = document.querySelector(rootSel);
        if (!sec) return false;
        const triggers = sec.querySelectorAll(
          '[aria-expanded="false"], [aria-haspopup="listbox"], [aria-haspopup="menu"], [aria-haspopup="dialog"], [aria-haspopup="true"]'
        );
        let clicked = 0;
        for (const t of triggers) {
          if (t instanceof HTMLElement && !t.hasAttribute('disabled')) {
            t.click();
            clicked++;
            if (clicked >= 2) break;
          }
        }
        return clicked > 0;
      }, sel);

      if (openedAny) {
        await page.waitForTimeout(30);
        const afterHits = await findVerticalScrollbars(page, sel);
        // Filter for newly introduced or worsened scrollbars (especially preview wrapper or popovers)
        const initialKeys = new Set(initialHits.map((h) => `${h.tag}:${h.className}`));
        const newHits = afterHits.filter(
          (h) => h.isPreviewWrapper || !initialKeys.has(`${h.tag}:${h.className}`)
        );
        if (newHits.length > 0) {
          report.componentsAfterOpen.push({
            id: comp.id,
            exportName: comp.exportName,
            hits: newHits,
          });
        }
        // Press Escape to close before moving on
        await page.keyboard.press('Escape');
      }
    }

    // 3. Check Examples Studio (#/examples)
    await page.evaluate(() => {
      window.location.hash = '#/examples';
    });
    await page.waitForTimeout(250);
    report.examples = await findVerticalScrollbars(page, 'main');

    await context.close();
  } finally {
    await browser.close();
    server.closeAllConnections?.();
    server.close();
  }

  const outPath = path.join(QA_ARTIFACTS_DIR, 'vertical-scrollbars.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');

  console.log('=== VERTICAL SCROLLBAR SCAN COMPLETE ===');
  console.log('Overview / Specimen hits:', report.specimenBoard.length);
  console.log('Components with initial vertical scrollbar:', report.componentsInitial.length);
  console.log('Components introducing vertical scrollbar when opened:', report.componentsAfterOpen.length);
  console.log('Examples Studio vertical scrollbar hits:', report.examples.length);

  console.log('\n--- PREVIEW WRAPPER SCROLLBARS (Initial) ---');
  for (const c of report.componentsInitial.filter((x) => x.hits.some((h) => h.isPreviewWrapper))) {
    const h = c.hits.find((x) => x.isPreviewWrapper);
    console.log(`  [Initial Preview] ${c.exportName}: clientH=${h.clientHeight}, scrollH=${h.scrollHeight} (+${h.overflowDiff}px)`);
  }

  console.log('\n--- PREVIEW WRAPPER SCROLLBARS (After Opening Trigger) ---');
  for (const c of report.componentsAfterOpen.filter((x) => x.hits.some((h) => h.isPreviewWrapper))) {
    const h = c.hits.find((x) => x.isPreviewWrapper);
    console.log(`  [Opened Preview] ${c.exportName}: clientH=${h.clientHeight}, scrollH=${h.scrollHeight} (+${h.overflowDiff}px)`);
  }

  console.log('\n--- INNER COMPONENT VERTICAL SCROLLBARS (Initial) ---');
  for (const c of report.componentsInitial.filter((x) => x.hits.some((h) => !h.isPreviewWrapper))) {
    for (const h of c.hits.filter((x) => !x.isPreviewWrapper)) {
      console.log(`  [Inner Initial] ${c.exportName} <${h.tag} role=${h.role} label=${h.ariaLabel}>: clientH=${h.clientHeight}, scrollH=${h.scrollHeight} | cls=${h.className.slice(0, 80)}`);
    }
  }

  console.log('\n--- INNER COMPONENT VERTICAL SCROLLBARS (After Opening Trigger) ---');
  for (const c of report.componentsAfterOpen.filter((x) => x.hits.some((h) => !h.isPreviewWrapper))) {
    for (const h of c.hits.filter((x) => !x.isPreviewWrapper)) {
      console.log(`  [Inner Opened] ${c.exportName} <${h.tag} role=${h.role} label=${h.ariaLabel}>: clientH=${h.clientHeight}, scrollH=${h.scrollHeight} | cls=${h.className.slice(0, 80)}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
