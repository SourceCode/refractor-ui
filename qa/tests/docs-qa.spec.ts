import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

interface ViewportCase {
  id: string;
  width: number;
  height: number;
}

const KEY_VIEWPORTS: ReadonlyArray<ViewportCase> = [
  { id: 'mobile-min-320', width: 320, height: 568 },
  { id: 'mobile-iphone-390', width: 390, height: 844 },
  { id: 'mobile-landscape-568', width: 568, height: 320 },
  { id: 'tablet-768', width: 768, height: 1024 },
  { id: 'breakpoint-lg-minus-1', width: 1023, height: 768 },
  { id: 'breakpoint-lg-exact', width: 1024, height: 768 },
  { id: 'breakpoint-lg-plus-1', width: 1025, height: 768 },
  { id: 'desktop-1440', width: 1440, height: 900 },
  { id: 'desktop-qhd-2560', width: 2560, height: 1440 },
];

const GUIDE_ROUTES: ReadonlyArray<{ id: string; hash: string }> = [
  { id: 'getting-started', hash: '#/getting-started' },
  { id: 'theming', hash: '#/theming' },
  { id: 'cli', hash: '#/cli' },
  { id: 'architecture', hash: '#/architecture' },
];

const REMEDIATED_A11Y_COMPONENTS: ReadonlyArray<string> = [
  'comment-thread',
  'slash-command-menu',
  'formula-spreadsheet-grid',
  'collection-item-editor',
  'pipeline-pulse-loader',
  'skeleton-loader',
  'split-text-reveal',
  'tear-off-menu',
  'file-metadata-inspector',
  'miller-columns-browser',
  'csv-column-mapper',
];

test.describe('Refractor UI Documentation — Responsive & Structural QA Gate', () => {
  for (const route of GUIDE_ROUTES) {
    test(`zero horizontal overflow across viewports & breakpoints on ${route.id}`, async ({
      page,
    }) => {
      const pageErrors: string[] = [];
      page.on('pageerror', (err) => pageErrors.push(String(err)));

      await page.goto(route.hash, { waitUntil: 'networkidle' });
      await page.waitForTimeout(150);

      for (const vp of KEY_VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        const overflowPx = await page.evaluate(
          () => Math.max(0, document.documentElement.scrollWidth - window.innerWidth)
        );
        expect(
          overflowPx,
          `Route ${route.id} overflowed horizontally by ${overflowPx}px at ${vp.id} (${vp.width}x${vp.height})`
        ).toBe(0);
      }

      expect(pageErrors).toEqual([]);
    });

    test(`WCAG 2.2 AA zero-violation gate on ${route.id}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route.hash, { waitUntil: 'networkidle' });
      await page.waitForTimeout(150);

      const axeResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(
        axeResults.violations,
        `WCAG 2.2 AA violations on ${route.id}: ${JSON.stringify(
          axeResults.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length }))
        )}`
      ).toEqual([]);
    });
  }

  test('mobile navigation drawer, Escape dismissal, theme toggle, and browser Back/Forward', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('#/getting-started', { waitUntil: 'networkidle' });

    const menuBtn = page.getByRole('button', { name: 'Toggle component sidebar' });
    const box = await menuBtn.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);

    await menuBtn.click();
    await expect(page.getByTestId('mobile-sidebar-backdrop')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('mobile-sidebar-backdrop')).toHaveCount(0);

    // Theme mode toggle
    const darkToggle = page.getByRole('button', { name: /Obsidian/i });
    await darkToggle.click();
    await expect(page.locator('html')).toHaveClass(/dark/);

    // Browser Back/Forward hash navigation
    await page.evaluate(() => {
      window.location.hash = '#/theming';
    });
    await expect.poll(() => page.evaluate(() => window.location.hash)).toBe('#/theming');
    await page.goBack();
    await expect.poll(() => page.evaluate(() => window.location.hash)).toBe('#/getting-started');
  });

  test('focused component pages render H1 heading and pass remediated WCAG 2.2 AA checks', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('#/getting-started', { waitUntil: 'networkidle' });

    for (const compId of REMEDIATED_A11Y_COMPONENTS) {
      await page.evaluate((id) => {
        window.location.hash = `#/component/${id}`;
      }, compId);
      await page.waitForSelector(`section#${compId}`);

      const h1Count = await page.locator(`section#${compId} h1`).count();
      expect(h1Count, `Focused view for ${compId} should render an <h1>`).toBe(1);

      const axeResults = await new AxeBuilder({ page })
        .include(`section#${compId}`)
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const criticalViolations = axeResults.violations.filter((v) => v.impact === 'critical');
      expect(
        criticalViolations,
        `Critical WCAG violations on ${compId}: ${JSON.stringify(
          criticalViolations.map((v) => ({ id: v.id, nodes: v.nodes.length }))
        )}`
      ).toEqual([]);
    }
  });
});
