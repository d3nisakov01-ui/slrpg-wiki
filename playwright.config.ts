import { defineConfig } from '@playwright/test';
const port = Number(process.env.TEST_PORT ?? 4329);
/** Проверяется готовая сборка (npm run build) под базовым путём, как на GitHub Pages. */
export default defineConfig({
  testDir: 'tests', fullyParallel: true, workers: 4, retries: 0, timeout: 30_000, reporter: [['list']],
  use: { baseURL: `http://127.0.0.1:${port}/slrpg-wiki/`, browserName: 'chromium', channel: process.env.CI ? undefined : 'chrome' },
  webServer: { command: 'node scripts/preview.ts', port, env: { PORT: String(port) }, reuseExistingServer: false },
});
