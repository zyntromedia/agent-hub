import { defineConfig } from '@playwright/test'; 

const isCI = !!process.env.CI; 
const env = process.env.TEST_ENV || 'local';

const settings = {
  local: {
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'on',
    retries: 0,
  },

  ci: {
    trace: 'on-first-retry',
    video: 'on-first-retry',
    screenshot: 'only-on-failure',
    retries: 2,
  },

  nightly: {
    trace: 'on',
    video: 'on',
    screenshot: 'on',
    retries: 1,
  },
}[env];

export default defineConfig({
  testDir: './tests',

  timeout: 60_000,

  retries: settings.retries,

  workers: isCI ? 4 : undefined,

  reporter: [
    ['html'],
    ['list'],
  ],

  use: {
    baseURL: process.env.BASE_URL,

    trace: settings.trace,
    video: settings.video,
    screenshot: settings.screenshot,

    actionTimeout: 15000,
    navigationTimeout: 30000,
  },

  projects: [
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'edge',
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'safari',
      use: {
        ...devices['Desktop Safari'],
      },
    },
{
  name: 'mobile-chrome',
  use: {
    ...devices['Pixel 7'],
  },
},

{
  name: 'mobile-safari',
  use: {
    ...devices['iPhone 15'],
  },
},

  ],
});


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
reporter: process.env.CI
  ? [
      ['blob'],
      ['json', { outputFile: 'test-results/results.json' }],
      ['html']
    ]
  : [
      ['html'],
      ['list']
    ]

});
