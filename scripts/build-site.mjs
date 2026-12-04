// Assembles the static site published to GitHub Pages after each CI run:
// the evidence gallery as the home page, plus the full Cypress report.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("evidence", "site", { recursive: true });
const hasReport = existsSync("reports/cypress/index.html");
if (hasReport) cpSync("reports/cypress", "site/report", { recursive: true });
if (existsSync("reports/tool-comparison.md")) cpSync("reports/tool-comparison.md", "site/tool-comparison.md");

const links = [
  hasReport ? '<a href="report/index.html">Báo cáo Cypress đầy đủ</a>' : "",
  '<a href="https://github.com/qtt-it/seminar-automation">Mã nguồn trên GitHub</a>',
].filter(Boolean).join(" · ");
const html = readFileSync("site/index.html", "utf8").replace("<!--links-->", `<p style="margin:0 0 18px;font-weight:600">${links}</p>`);
writeFileSync("site/index.html", html);
writeFileSync("site/.nojekyll", "");
console.log(`site built (${hasReport ? "with" : "without"} Cypress report)`);
