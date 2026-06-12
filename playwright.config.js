// playwright.config.js
import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

const LT_USERNAME    = process.env.LT_USERNAME    || 'YOUR_LT_USERNAME';
const LT_ACCESS_KEY  = process.env.LT_ACCESS_KEY  || 'YOUR_LT_ACCESS_KEY';

// ── LambdaTest capability factory ──────────────────────────────────────────
function ltCapabilities(browserName, browserVersion, platform) {
  return {
    browserName,
    browserVersion,
    'LT:Options': {
      platform,
      build  : 'Playwright 101 Assignment',
      name   : `${browserName} on ${platform}`,
      user   : LT_USERNAME,
      accessKey: LT_ACCESS_KEY,
      // ── Required by the assignment ──────────────────────────────────────
      network : true,   // network logs
      video   : true,   // video recording
      screenshot: true, // screenshots
      console : true,   // console logs
      // ────────────────────────────────────────────────────────────────────
    },
  };
}

const WS_ENDPOINT = `wss://cdp.lambdatest.com/playwright?capabilities=`;

export default defineConfig({
  testDir   : './tests',
  timeout   : 60_000,
  retries   : 1,
  fullyParallel: true,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  // ── Two parallel projects = two browser/OS combos ──────────────────────
  projects: [
    {
      name: 'Windows10-Chrome',
      use: {
        connectOptions: {
          wsEndpoint:
            WS_ENDPOINT +
            encodeURIComponent(
              JSON.stringify(ltCapabilities('Chrome', 'latest', 'Windows 10'))
            ),
        },
      },
    },
    {
      name: 'macOS-Firefox',
      use: {
        connectOptions: {
          wsEndpoint:
            WS_ENDPOINT +
            encodeURIComponent(
              JSON.stringify(ltCapabilities('Firefox', 'latest', 'MacOS Catalina'))
            ),
        },
      },
    },
  ],
});
