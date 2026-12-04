// Runs the same three scenarios with Selenium, Cypress and Playwright and
// records how long each tool takes from command start to exit.
// Usage: node scripts/compare-tools.mjs [runs=5]   (app must be up on BASE_URL)
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";

const RUNS = Number(process.argv[2] ?? 5);
const TOOLS = [
  { name: "Selenium WebDriver", pkg: "selenium-webdriver", file: "compare/selenium/shop.test.mjs", cmd: ["node", ["--test", "compare/selenium/shop.test.mjs"]] },
  { name: "Cypress", pkg: "cypress", file: "compare/cypress/shop.cy.ts", cmd: ["npx", ["cypress", "run", "--browser", "chrome", "--config-file", "compare/cypress/cypress.config.ts"]] },
  { name: "Playwright", pkg: "@playwright/test", file: "compare/playwright/shop.spec.ts", cmd: ["npx", ["playwright", "test", "-c", "compare/playwright/playwright.config.ts"]] },
];

const version = (pkg) => JSON.parse(readFileSync(`node_modules/${pkg}/package.json`, "utf8")).version;
const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
// Lines that carry code: no blanks, no comment-only lines.
const loc = (file) => readFileSync(file, "utf8").split("\n").filter((l) => l.trim() && !l.trim().startsWith("//")).length;
const waits = (file) => (readFileSync(file, "utf8").match(/driver\.wait\(|waitFor|cy\.wait\(/g) ?? []).length;

const rows = [];
for (const t of TOOLS) {
  const times = [];
  let failed = 0;
  for (let i = 0; i < RUNS; i++) {
    const start = performance.now();
    const r = spawnSync(t.cmd[0], t.cmd[1], { encoding: "utf8", env: { ...process.env, FORCE_COLOR: "0" } });
    const secs = (performance.now() - start) / 1000;
    if (r.status !== 0) {
      failed++;
      console.error(`${t.name} run ${i + 1} FAILED\n${(r.stdout + r.stderr).slice(-1500)}`);
    } else times.push(secs);
    console.log(`${t.name} run ${i + 1}/${RUNS}: ${secs.toFixed(1)}s ${r.status === 0 ? "pass" : "FAIL"}`);
  }
  rows.push({
    tool: t.name,
    version: version(t.pkg),
    file: t.file,
    linesOfCode: loc(t.file),
    explicitWaits: waits(t.file),
    runs: RUNS,
    failedRuns: failed,
    secondsEachRun: times.map((s) => Number(s.toFixed(2))),
    medianSeconds: times.length ? Number(median(times).toFixed(2)) : null,
    minSeconds: times.length ? Number(Math.min(...times).toFixed(2)) : null,
    maxSeconds: times.length ? Number(Math.max(...times).toFixed(2)) : null,
  });
}

const out = {
  measuredAt: new Date().toISOString(),
  machine: `${os.cpus()[0].model}, ${os.cpus().length} cores, ${Math.round(os.totalmem() / 2 ** 30)} GB RAM, ${os.platform()} ${os.release()}`,
  node: process.version,
  method: `Each tool runs the same 3 scenarios headless in Chrome/Chromium against the same local server. Time is wall clock for the whole command (browser start-up included), ${RUNS} runs, median reported.`,
  rows,
};
mkdirSync("reports", { recursive: true });
writeFileSync("reports/tool-comparison.json", JSON.stringify(out, null, 2));
const md = [
  "# Tool comparison: measured results",
  "",
  `Measured ${out.measuredAt.slice(0, 10)} on ${out.machine}, Node ${out.node}.`,
  "",
  out.method,
  "",
  "| Tool | Version | Lines of code | Explicit waits | Median time (s) | Min-max (s) | Failed runs |",
  "|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.tool} | ${r.version} | ${r.linesOfCode} | ${r.explicitWaits} | ${r.medianSeconds ?? "-"} | ${r.minSeconds ?? "-"}-${r.maxSeconds ?? "-"} | ${r.failedRuns}/${r.runs} |`),
  "",
].join("\n");
writeFileSync("reports/tool-comparison.md", md);
console.log("\n" + md);
