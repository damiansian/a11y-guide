import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: 0,
  use: {
    baseURL: 'http://localhost:5175',
    headless: true,
  },
  webServer: {
    command: 'npx vite --port 5175',
    port: 5175,
    reuseExistingServer: false,
    timeout: 15000,
  },
  projects: [
    {
      name: 'accessibility',
      testMatch: /a11y\.spec\.js/,
    },
  ],
})
