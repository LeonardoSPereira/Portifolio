import { defineConfig, devices } from '@playwright/test'

const PORT = 3100
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL ?? `http://127.0.0.1:${PORT}`

const maxFailures = process.env.PLAYWRIGHT_MAX_FAILURES
  ? Number(process.env.PLAYWRIGHT_MAX_FAILURES)
  : undefined

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.test.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  maxFailures,
  reporter: [
    ['html', { open: 'never' }],
    ['json', { outputFile: 'test-results/playwright-report.json' }],
  ],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      testIgnore: '**/*.setup.e2e.test.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testIgnore: '**/*.setup.e2e.test.ts',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testIgnore: '**/*.setup.e2e.test.ts',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: `pnpm exec next dev --hostname 127.0.0.1 --port ${PORT}`,
        url: BASE_URL,
        reuseExistingServer: false,
        timeout: 120_000,
        env: {
          NEXT_DIST_DIR: '.next-playwright',
          NEXT_PUBLIC_CONTACT_EMAIL: 'test@leonardopereira.dev',
          NEXT_PUBLIC_GITHUB_URL: 'https://github.com/test-user',
          NEXT_PUBLIC_LINKEDIN_URL: 'https://linkedin.com/in/test-user',
          NEXT_PUBLIC_PROFILE_PHOTO_URL: '',
        },
      },
})
