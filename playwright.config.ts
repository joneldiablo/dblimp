import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";

const localChromePath = "/home/diablo/bin/google-chrome";
const executablePath =
  process.env.PLAYWRIGHT_CHROME_PATH ||
  (existsSync(localChromePath) ? localChromePath : undefined);

export default defineConfig({
  testDir: "./e2e",
  timeout: 45_000,
  expect: { timeout: 7_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:4399",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "off",
  },
  webServer: {
    command:
      "NODE_ENV=development yarn workspace dbl-showcase build && NODE_ENV=development yarn workspace dbl-showcase preview --host 127.0.0.1 --port 4399",
    url: "http://127.0.0.1:4399",
    reuseExistingServer: true,
    timeout: 180_000,
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        ...(executablePath ? { launchOptions: { executablePath } } : {}),
      },
    },
  ],
});
