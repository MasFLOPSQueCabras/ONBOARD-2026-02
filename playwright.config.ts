import { availableParallelism } from "node:os";
import { defineConfig, devices } from "@playwright/test";

const localWorkers = Math.min(12, Math.max(2, Math.floor(availableParallelism() / 2)));
const ciWorkers = Math.min(4, Math.max(2, availableParallelism()));

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? ciWorkers : localWorkers,
  reporter: process.env.CI ? [["github"], ["list"], ["./tests/support/retries.ts"]] : "list",
  use: {
    baseURL: "http://127.0.0.1:4173/ONBOARD-2026-02/",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    locale: "es-CO",
    timezoneId: "America/Bogota",
    reducedMotion: "reduce",
    serviceWorkers: "block",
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
