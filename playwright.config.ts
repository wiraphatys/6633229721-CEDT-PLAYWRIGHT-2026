import { defineConfig, devices } from "@playwright/test";
import { BASE_URL } from "./tests/constants/urls";

/**
 * Playwright configuration for the CURA Healthcare E2E test suite.
 *
 * Environment-aware settings:
 *  - CI: single worker, retries enabled, HTML reporter
 *  - Local: parallel workers, list reporter for fast feedback
 *
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",

  /** Run all test files in parallel. */
  fullyParallel: true,

  /** Prevent accidental `.only` calls from slipping into CI. */
  forbidOnly: !!process.env.CI,

  /** Retry failed tests twice on CI; no retries locally to keep feedback fast. */
  retries: process.env.CI ? 2 : 0,

  /** Limit parallelism on CI to avoid resource contention. */
  workers: process.env.CI ? 1 : undefined,

  /** Use list reporter locally for concise output; HTML on CI for artefact upload. */
  reporter: process.env.CI ? "html" : "list",

  use: {
    /** All `page.goto('/')` calls resolve relative to this URL. */
    baseURL: BASE_URL,

    /** Capture a trace on the first retry to simplify debugging failures. */
    trace: "on-first-retry",

    /** Screenshot only on failure to keep artefact storage lean. */
    screenshot: "only-on-failure",

    /** Retain video only for failed tests. */
    video: "retain-on-failure",

    /** Global action timeout — prevents tests hanging indefinitely. */
    actionTimeout: 10_000,

    /** Navigation timeout — generous for the Heroku demo app cold starts. */
    navigationTimeout: 30_000,
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
});
