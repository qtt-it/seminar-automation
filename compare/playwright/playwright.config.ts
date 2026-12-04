import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  workers: 1,
  reporter: [["list"]],
  use: { baseURL: process.env.BASE_URL || "http://localhost:3100", headless: true, viewport: { width: 1280, height: 720 } },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
});
