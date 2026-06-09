import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 4,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',

  // 1. Total Test Timeout: Maximum time an individual test() block can take
  timeout: 30000, // 30 seconds

  // 2. Global Suite Timeout: Maximum time for the entire test run across all files
  globalTimeout: 600000, // 10 minutes

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  // use: defines how the browser behaves, what settings it uses, and which artifacts it captures during execution.
  
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    testIdAttribute: 'data-pw', // Configure the attribute used by getByTestId() locator
    // With above configuration, you can use page.getByTestId('submit-button') to locate an 
    // element with data-pw="submit-button"

    // once we change that configuration, page.getByTestId('submit-button') will only look for data-pw="submit-button". 
    // It will no longer search for the standard data-testid attribute.

    // 3. Action Timeout: Maximum time for clicks, fills, and type actions to wait
    actionTimeout: 10000, // 10 seconds

    // 4. Navigation Timeout: Maximum time allowed for page.goto() or page.waitForURL()
    navigationTimeout: 15000, // 15 seconds
  },

  expect: {
    timeout: 5000, // 5 seconds
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

/*     {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
 */
    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
