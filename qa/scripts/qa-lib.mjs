import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium, firefox, webkit } from '@playwright/test';

export const ROOT_DIR = process.cwd();
export const DOCS_DIST_DIR = path.join(ROOT_DIR, 'apps', 'docs', 'dist');
export const QA_DIR = path.join(ROOT_DIR, 'qa');
export const QA_ARTIFACTS_DIR = path.join(QA_DIR, 'artifacts');
export const QA_REPORTS_DIR = path.join(QA_DIR, 'reports');
export const QA_SCREENSHOTS_DIR = path.join(QA_ARTIFACTS_DIR, 'screenshots');

export const MANDATORY_VIEWPORTS = [
  // 5.1 Mobile — Portrait
  { id: 'mobile-min', group: 'mobile-portrait', name: 'Minimum supported mobile', width: 320, height: 568, isMobile: true, hasTouch: true, dpr: 2 },
  { id: 'mobile-compact-android', group: 'mobile-portrait', name: 'Compact Android', width: 360, height: 640, isMobile: true, hasTouch: true, dpr: 2 },
  { id: 'mobile-standard-android', group: 'mobile-portrait', name: 'Standard Android', width: 360, height: 800, isMobile: true, hasTouch: true, dpr: 3 },
  { id: 'mobile-compact-iphone', group: 'mobile-portrait', name: 'Compact iPhone', width: 375, height: 667, isMobile: true, hasTouch: true, dpr: 2 },
  { id: 'mobile-standard-iphone', group: 'mobile-portrait', name: 'Standard iPhone', width: 390, height: 844, isMobile: true, hasTouch: true, dpr: 3 },
  { id: 'mobile-modern-iphone', group: 'mobile-portrait', name: 'Modern iPhone', width: 393, height: 852, isMobile: true, hasTouch: true, dpr: 3 },
  { id: 'mobile-large-android', group: 'mobile-portrait', name: 'Large Android', width: 412, height: 915, isMobile: true, hasTouch: true, dpr: 3 },
  { id: 'mobile-large-iphone', group: 'mobile-portrait', name: 'Large iPhone', width: 430, height: 932, isMobile: true, hasTouch: true, dpr: 3 },
  { id: 'mobile-xl', group: 'mobile-portrait', name: 'Extra-large mobile', width: 440, height: 956, isMobile: true, hasTouch: true, dpr: 3 },

  // 5.2 Mobile — Landscape
  { id: 'mobile-land-compact', group: 'mobile-landscape', name: 'Compact mobile landscape', width: 568, height: 320, isMobile: true, hasTouch: true, dpr: 2 },
  { id: 'mobile-land-standard', group: 'mobile-landscape', name: 'Standard mobile landscape', width: 667, height: 375, isMobile: true, hasTouch: true, dpr: 2 },
  { id: 'mobile-land-modern', group: 'mobile-landscape', name: 'Modern mobile landscape', width: 844, height: 390, isMobile: true, hasTouch: true, dpr: 3 },
  { id: 'mobile-land-large', group: 'mobile-landscape', name: 'Large mobile landscape', width: 932, height: 430, isMobile: true, hasTouch: true, dpr: 3 },

  // 5.3 Tablet
  { id: 'tablet-standard', group: 'tablet', name: 'Standard tablet', width: 768, height: 1024, isMobile: false, hasTouch: true, dpr: 2 },
  { id: 'tablet-standard-land', group: 'tablet', name: 'Standard tablet landscape', width: 1024, height: 768, isMobile: false, hasTouch: true, dpr: 2 },
  { id: 'tablet-modern', group: 'tablet', name: 'Modern tablet', width: 820, height: 1180, isMobile: false, hasTouch: true, dpr: 2 },
  { id: 'tablet-modern-land', group: 'tablet', name: 'Modern tablet landscape', width: 1180, height: 820, isMobile: false, hasTouch: true, dpr: 2 },
  { id: 'tablet-large', group: 'tablet', name: 'Large tablet', width: 1024, height: 1366, isMobile: false, hasTouch: true, dpr: 2 },
  { id: 'tablet-large-land', group: 'tablet', name: 'Large tablet landscape', width: 1366, height: 1024, isMobile: false, hasTouch: true, dpr: 2 },

  // 5.4 Desktop and Laptop
  { id: 'desktop-compact', group: 'desktop', name: 'Compact laptop', width: 1024, height: 768, isMobile: false, hasTouch: false, dpr: 1 },
  { id: 'desktop-standard-laptop', group: 'desktop', name: 'Standard laptop', width: 1280, height: 800, isMobile: false, hasTouch: false, dpr: 1 },
  { id: 'desktop-hd-laptop', group: 'desktop', name: 'HD laptop', width: 1366, height: 768, isMobile: false, hasTouch: false, dpr: 1 },
  { id: 'desktop-standard', group: 'desktop', name: 'Standard desktop', width: 1440, height: 900, isMobile: false, hasTouch: false, dpr: 1 },
  { id: 'desktop-large-laptop', group: 'desktop', name: 'Large laptop', width: 1536, height: 864, isMobile: false, hasTouch: false, dpr: 1.5 },
  { id: 'desktop-large', group: 'desktop', name: 'Large desktop', width: 1600, height: 900, isMobile: false, hasTouch: false, dpr: 1 },
  { id: 'desktop-fhd', group: 'desktop', name: 'Full HD', width: 1920, height: 1080, isMobile: false, hasTouch: false, dpr: 1 },
  { id: 'desktop-ultrawide', group: 'desktop', name: 'Ultrawide', width: 2560, height: 1080, isMobile: false, hasTouch: false, dpr: 1 },
  { id: 'desktop-qhd', group: 'desktop', name: 'QHD', width: 2560, height: 1440, isMobile: false, hasTouch: false, dpr: 1 },
  { id: 'desktop-super-ultrawide', group: 'desktop', name: 'Super ultrawide', width: 3440, height: 1440, isMobile: false, hasTouch: false, dpr: 1 },
  { id: 'desktop-4k', group: 'desktop', name: '4K', width: 3840, height: 2160, isMobile: false, hasTouch: false, dpr: 2 },
];

// Tailwind v4 default breakpoints: sm=640, md=768, lg=1024, xl=1280, 2xl=1536
export const BREAKPOINT_BOUNDARIES = [
  639, 640, 641,
  767, 768, 769,
  1023, 1024, 1025,
  1279, 1280, 1281,
  1535, 1536, 1537,
];

export const DOC_ROUTES = [
  { id: 'overview', hash: '#/', title: 'Overview & Catalog' },
  { id: 'getting-started', hash: '#/getting-started', title: 'Getting Started' },
  { id: 'theming', hash: '#/theming', title: 'Theming & Colors' },
  { id: 'cli', hash: '#/cli', title: 'CLI & Swizzle' },
  { id: 'architecture', hash: '#/architecture', title: 'Architecture & Security' },
  { id: 'examples', hash: '#/examples', title: 'Examples Studio' },
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
};

export function findCachedExecutable(engine) {
  const localAppData = process.env.LOCALAPPDATA;
  if (!localAppData) return undefined;
  const cacheDir = path.join(localAppData, 'ms-playwright');
  if (!fs.existsSync(cacheDir)) return undefined;

  const entries = fs.readdirSync(cacheDir).sort().reverse();
  if (engine === 'chromium') {
    for (const dir of entries) {
      if (dir.startsWith('chromium-')) {
        const exe = path.join(cacheDir, dir, 'chrome-win64', 'chrome.exe');
        if (fs.existsSync(exe)) return exe;
      }
    }
  } else if (engine === 'firefox') {
    for (const dir of entries) {
      if (dir.startsWith('firefox-')) {
        const exe = path.join(cacheDir, dir, 'firefox', 'firefox.exe');
        if (fs.existsSync(exe)) return exe;
      }
    }
  } else if (engine === 'webkit') {
    for (const dir of entries) {
      if (dir.startsWith('webkit-')) {
        const exe = path.join(cacheDir, dir, 'Playwright.exe');
        if (fs.existsSync(exe)) return exe;
      }
    }
  } else if (engine === 'msedge') {
    const edgePaths = [
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    ];
    for (const exe of edgePaths) {
      if (fs.existsSync(exe)) return exe;
    }
  }
  return undefined;
}

export async function launchBrowser(engine = 'chromium') {
  const browserType =
    engine === 'firefox' ? firefox : engine === 'webkit' ? webkit : chromium;
  const executablePath = findCachedExecutable(engine);
  try {
    return await browserType.launch(executablePath ? { executablePath } : {});
  } catch {
    return await browserType.launch();
  }
}

export function startStaticServer(distDir = DOCS_DIST_DIR, basePath = '/') {
  return new Promise((resolve, reject) => {
    const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url ?? '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(reqUrl.pathname);

      if (normalizedBase !== '/' && pathname.startsWith(normalizedBase)) {
        pathname = '/' + pathname.slice(normalizedBase.length);
      }

      if (pathname === '/' || pathname === '') {
        pathname = '/index.html';
      }

      const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
      let filePath = path.join(distDir, safePath);

      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(distDir, 'index.html');
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream',
        'Cache-Control': 'no-cache',
      });
      fs.createReadStream(filePath).pipe(res);
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      const url = `http://127.0.0.1:${port}${normalizedBase}`;
      resolve({ server, port, url });
    });
  });
}

export function getComponentInventoryFromSource() {
  const regPath = path.join(ROOT_DIR, 'apps', 'docs', 'src', 'docs', 'registry.ts');
  const regSrc = fs.readFileSync(regPath, 'utf8');
  const components = [];
  const blockRe =
    /\{\s*id:\s*['"]([^'"]+)['"],\s*title:\s*(?:'([^']+)'|"([^"]+)"),\s*exportName:\s*['"]([^'"]+)['"],\s*category:\s*['"]([^'"]+)['"],\s*categoryTitle:\s*(?:'([^']+)'|"([^"]+)")/g;
  let match;
  while ((match = blockRe.exec(regSrc)) !== null) {
    components.push({
      id: match[1],
      title: match[2] ?? match[3],
      exportName: match[4],
      category: match[5],
      categoryTitle: match[6] ?? match[7],
    });
  }
  return components;
}

export async function inspectPageMetrics(page, options = {}) {
  const { checkTouchTargets = false, scopeSelector = null } = options;
  return await page.evaluate(
    ({ checkTouch, scopeSel }) => {
      const docEl = document.documentElement;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scrollWidth = docEl.scrollWidth;
      const clientWidth = docEl.clientWidth;
      const horizontalOverflowPx = Math.max(0, scrollWidth - vw);

      const root = scopeSel ? document.querySelector(scopeSel) : document.body;

      // Find elements causing horizontal overflow
      const overflowingElements = [];
      if (horizontalOverflowPx > 0 && root) {
        const all = root.querySelectorAll('*');
        for (const el of all) {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (rect.right > vw + 1) {
            // Check if inside an intentional horizontal scroll container
            let ancestor = el.parentElement;
            let insideScrollContainer = false;
            while (ancestor && ancestor !== docEl) {
              const style = window.getComputedStyle(ancestor);
              if (
                (style.overflowX === 'auto' || style.overflowX === 'scroll') &&
                ancestor.getBoundingClientRect().right <= vw + 1
              ) {
                insideScrollContainer = true;
                break;
              }
              ancestor = ancestor.parentElement;
            }
            if (!insideScrollContainer) {
              overflowingElements.push({
                tag: el.tagName.toLowerCase(),
                id: el.id || null,
                className: typeof el.className === 'string' ? el.className.slice(0, 100) : '',
                right: Math.round(rect.right),
                overflowBy: Math.round(rect.right - vw),
                text: (el.textContent || '').trim().slice(0, 40),
              });
              if (overflowingElements.length >= 10) break;
            }
          }
        }
      }

      // Heading hierarchy check
      const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')]
        .filter((h) => {
          const r = h.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        })
        .map((h) => ({
          level: Number(h.tagName.slice(1)),
          text: (h.textContent || '').trim().slice(0, 60),
        }));

      const hasH1 = headings.some((h) => h.level === 1);
      const headingSkips = [];
      for (let i = 1; i < headings.length; i++) {
        if (headings[i].level > headings[i - 1].level + 1) {
          headingSkips.push({
            from: headings[i - 1].level,
            to: headings[i].level,
            text: headings[i].text,
          });
        }
      }

      // Touch target audit (44x44 CSS px on mobile/tablet for primary interactive controls)
      const smallTouchTargets = [];
      if (checkTouch && root) {
        const interactive = root.querySelectorAll(
          'button:not([disabled]), a[href], input:not([type="hidden"]):not([disabled]), select:not([disabled]), [role="tab"], [role="button"]'
        );
        for (const el of interactive) {
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
            continue;
          }
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          // Skip inline text links inside paragraphs
          if (el.tagName === 'A' && el.closest('p, footer')) continue;
          if (rect.width < 44 || rect.height < 44) {
            smallTouchTargets.push({
              tag: el.tagName.toLowerCase(),
              role: el.getAttribute('role') || null,
              label: (
                el.getAttribute('aria-label') ||
                el.textContent ||
                ''
              )
                .trim()
                .slice(0, 40),
              width: Math.round(rect.width),
              height: Math.round(rect.height),
            });
          }
        }
      }

      // Check broken images
      const brokenImages = [...document.querySelectorAll('img')]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src') || 'unknown');

      // DOM node count
      const domNodeCount = document.querySelectorAll('*').length;

      return {
        viewport: { width: vw, height: vh },
        scrollWidth,
        clientWidth,
        horizontalOverflowPx,
        overflowingElements,
        hasH1,
        headingCount: headings.length,
        headingSkips,
        smallTouchTargetCount: smallTouchTargets.length,
        smallTouchTargets: smallTouchTargets.slice(0, 15),
        brokenImages,
        domNodeCount,
      };
    },
    { checkTouch: checkTouchTargets, scopeSel: scopeSelector }
  );
}
