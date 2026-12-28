import { defineConfig, devices } from '@playwright/test';

/**
 * W10–W11 cross-browser check against the **production preview** build.
 *
 * Kept separate from the default suite so `npm run test:e2e` stays fast and
 * Chrome-only, while this config runs the same representative workflow in
 * Chromium, Firefox and WebKit. WebKit here is Playwright's WebKit build, not a
 * real Safari installation.
 */
const PORT = 4180;
const BASE_URL = `http://localhost:${PORT}/anatomy-of-time/`;

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: /w10-cross-browser\.spec\.ts/,
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  timeout: 120_000,
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium-preview', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'firefox-preview', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit-preview', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: `npm run preview -- --port ${PORT} --strictPort`,
    url: BASE_URL,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
