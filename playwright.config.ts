import { availableParallelism } from "node:os";
import { defineConfig, devices } from "@playwright/test";

const localWorkers = Math.min(6, Math.max(2, Math.floor(availableParallelism() / 2)));

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  timeout: process.env.CI ? 60_000 : 30_000,
  expect: { timeout: process.env.CI ? 15_000 : 5_000 },
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : localWorkers,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: "http://127.0.0.1:4173/ONBOARD-2026-02/",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    locale: "es-CO",
    timezoneId: "America/Bogota",
    reducedMotion: "reduce",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: "bun run preview --host 127.0.0.1 --port 4173 --strictPort",
    url: "http://127.0.0.1:4173/ONBOARD-2026-02/",
    reuseExistingServer: !process.env.CI,
  },
});
