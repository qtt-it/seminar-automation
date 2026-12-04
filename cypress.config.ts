import { defineConfig } from "cypress";
import fs from "node:fs";
import path from "node:path";
// The reporter ships its run hooks separately so they can share before:run /
// after:run with our own code (Cypress keeps only one handler per event).
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { beforeRunHook, afterRunHook } = require("cypress-mochawesome-reporter/lib");

const BASE_URL = process.env.BASE_URL || "http://localhost:3100";
const EVIDENCE_DIR = "evidence";

export default defineConfig({
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "reports/cypress",
    reportPageTitle: "MiniShop - Cypress test report",
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  video: true,
  videosFolder: "reports/videos",
  screenshotsFolder: "cypress/screenshots",
  viewportWidth: 1280,
  viewportHeight: 720,
  retries: { runMode: 1, openMode: 0 },
  e2e: {
    baseUrl: BASE_URL,
    specPattern: "cypress/e2e/**/*.cy.ts",
    supportFile: "cypress/support/e2e.ts",
    setupNodeEvents(on, config) {
      const cleaned = new Set<string>(); // case folders already emptied in this run
      const results: unknown[] = [];

      on("before:run", async (details) => {
        await beforeRunHook(details);
      });

      // cy.evidence() names its screenshots "<CASE-ID>/<NN>-<label>".
      // Copy each one to evidence/<MODULE>/<CASE-ID>/ so the folder mirrors the test catalogue.
      on("after:screenshot", (details) => {
        const m = details.name?.match(/^(([A-Z]+)-\d+)\/(.+)$/);
        if (!m) return;
        const [, caseId, module, file] = m;
        const dir = path.join(EVIDENCE_DIR, module, caseId);
        if (!cleaned.has(caseId)) {
          fs.rmSync(dir, { recursive: true, force: true });
          cleaned.add(caseId);
        }
        fs.mkdirSync(dir, { recursive: true });
        fs.copyFileSync(details.path, path.join(dir, `${file}.png`));
      });

      on("task", {
        // API cases have nothing to photograph, so they keep the raw exchange instead.
        saveEvidenceFile({ caseId, name, content }: { caseId: string; name: string; content: string }) {
          const dir = path.join(EVIDENCE_DIR, caseId.split("-")[0], caseId);
          if (!cleaned.has(caseId)) {
            fs.rmSync(dir, { recursive: true, force: true });
            cleaned.add(caseId);
          }
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, name), content);
          return null;
        },
      });

      on("after:spec", (spec, r) => {
        for (const t of r?.tests ?? []) {
          results.push({ spec: spec.name, title: t.title[t.title.length - 1], suite: t.title[0], state: t.state, duration: t.duration, attempts: t.attempts.length });
        }
      });

      on("after:run", async (run) => {
        fs.mkdirSync("reports", { recursive: true });
        const r = run as CypressCommandLine.CypressRunResult;
        fs.writeFileSync(
          "reports/results.json",
          JSON.stringify({ finishedAt: new Date().toISOString(), browser: `${r.browserName} ${r.browserVersion}`, cypress: r.cypressVersion, totalDuration: r.totalDuration, tests: results }, null, 2)
        );
        await afterRunHook();
      });

      return config;
    },
  },
});
