import { defineConfig } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

function findBrowserExecutable(engine: 'chromium' | 'firefox' | 'webkit'): string | undefined {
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
  }
  return undefined;
}

const chromiumExe = findBrowserExecutable('chromium');
const firefoxExe = findBrowserExecutable('firefox');
const webkitExe = findBrowserExecutable('webkit');

export default defineConfig({
  testDir: './qa/tests',
  timeout: 90_000,
  workers: process.env.CI ? 2 : 6,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: process.env.QA_BASE_URL ?? 'http://127.0.0.1:4173/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  webServer: process.env.QA_BASE_URL
    ? undefined
    : {
        command: 'pnpm --filter @refractor-ui/docs preview --port 4173 --host 127.0.0.1',
        url: 'http://127.0.0.1:4173/',
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        launchOptions: chromiumExe ? { executablePath: chromiumExe } : undefined,
      },
    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        launchOptions: firefoxExe ? { executablePath: firefoxExe } : undefined,
      },
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        launchOptions: webkitExe ? { executablePath: webkitExe } : undefined,
      },
    },
  ],
});
