import { defineConfig, devices } from "@playwright/test";

const e2eRunId = [process.env.GITHUB_RUN_ID, process.env.GITHUB_RUN_ATTEMPT].filter(Boolean).join("-") || `local-${process.pid}`;

// These tests submit reports and sign-ups, so they must never reach the live
// database. They always start their own server, on their own port, with the
// credentials from .env blanked: the app then uses its in-memory sample data.
// Never set reuseExistingServer to true: that server could be using live data.
const PORT = 3100;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const NO_LIVE_SERVICES = {
  NEXT_PUBLIC_SUPABASE_URL: "",
  SUPABASE_SERVICE_ROLE_KEY: "",
  TERMO_REQUIRE_SUPABASE: "",
  TERMO_ALLOW_MEMORY_STORE: "1",
  NTFY_TOPIC: "",
};

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  workers: 2,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    extraHTTPHeaders: {
      "x-forwarded-for": `127.0.0.1-e2e-${e2eRunId}`,
    },
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: `npm run dev -- -H 127.0.0.1 -p ${PORT}`,
    url: `${BASE_URL}/es`,
    env: NO_LIVE_SERVICES,
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: "mobile", use: { ...devices["Pixel 7"] } },
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
  ],
});
