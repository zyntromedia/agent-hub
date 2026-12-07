ts
import { defineConfig } from '@playwright/test'; 

const isCI = !!process.env.CI; 

export default defineConfig({
  testDir: './tests', 

  timeout: 60 * 1000, 

  expect: {
    timeout: 10 * 1000,
  }, 

  retries: isCI ? 2 : 0, 

  workers: isCI ? 4 : undefined, 

  reporter: isCI
    ? [
        ['html'],
        ['github'],
      ]
    : [
        ['html'],
        ['list'],
      ], 

  use: {
    baseURL: 'http://localhost:3000', 

    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000, 

    /* ===== Local ===== */
    screenshot: isCI
      ? 'only-on-failure'
      : 'on', 

    video: isCI
      ? 'on-first-retry'
      : 'retain-on-failure', 

    trace: isCI
      ? 'on-first-retry'
      : 'retain-on-failure',
  },
});
