import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:43765/flyscope/",
    viewport: { width: 1280, height: 900 },
  },
  webServer: {
    command: "npm run preview -- --port 43765 --strictPort",
    url: "http://127.0.0.1:43765/flyscope/",
    reuseExistingServer: false,
  },
});
