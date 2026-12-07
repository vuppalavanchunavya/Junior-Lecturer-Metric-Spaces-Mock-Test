import { defineConfig, devices } from '@playwright/test';
const live = process.env.BASE_URL;
export default defineConfig({
  testDir: 'tests',
  timeout: 120_000,
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: { baseURL: live ?? 'http://localhost:4173/', channel: 'chrome' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1366, height: 800 } } },
    { name: 'tablet', use: { viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  webServer: live ? undefined : { command: 'node tools/serve.mjs 4173', url: 'http://localhost:4173/', reuseExistingServer: true },
});
