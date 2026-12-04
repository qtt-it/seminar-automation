import { defineConfig } from "cypress";

// Bare config for the comparison: no reporter, no video, no evidence.
export default defineConfig({
  video: false,
  screenshotOnRunFailure: false,
  viewportWidth: 1280,
  viewportHeight: 720,
  e2e: { baseUrl: process.env.BASE_URL || "http://localhost:3100", specPattern: "compare/cypress/*.cy.ts", supportFile: false },
});
