import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

const LT_USERNAME   = process.env.LT_USERNAME;
const LT_ACCESS_KEY = process.env.LT_ACCESS_KEY;

function ltCaps(browserName, platform) {
  return JSON.stringify({
    browserName,
    browserVersion: 'latest',
    'LT:Options': {
      platform,
      build: 'Playwright 101 Assignment',
      name: `${browserName} on ${platform}`,
      user: LT_USERNAME,
      accessKey: LT_ACCESS_KEY,
      network: true,
      video: false,
      screenshot: true,
      console: true,
    }
  });
}

const WS = `wss://cdp.lambdatest.com/playwright?capabilities=`;

export default defineConfig({
  testDir: './tests',
  timeout: 180_000,
  retries: 1, 
  workers: 1, 
  fullyParallel: false,
  reporter: [['list'], ['html', { open: 'never' }]],
  projects: [
    {
      name: 'Windows10-Chrome',
      use: {
        connectOptions: {
          wsEndpoint: WS + encodeURIComponent(ltCaps('chrome', 'Windows 10')),
          timeout: 120_000,
        },
      },
    },
    {
      name: 'Windows11-Firefox',
      use: {
        connectOptions: {
          wsEndpoint: WS + encodeURIComponent(ltCaps('pw-firefox', 'Windows 10')),
          timeout: 120_000,
        },
      },
    },
  ],
});