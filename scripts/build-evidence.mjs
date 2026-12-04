// Turns the last Cypress run into the documents a reviewer reads:
//   evidence/README.md + evidence/index.html   evidence per test case
//   docs/test-cases.md                          the test case catalogue
//   docs/traceability-matrix.md                 story -> case -> spec -> evidence -> result
//   docs/jira-import.csv                        stories and test cases, ready for Jira CSV import
// Inputs: cypress/e2e/*.cy.ts (ids and titles), evidence/ (files), reports/results.json (results).
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { CASES, MODULES } from "./catalogue.mjs";

const SPEC_DIR = "cypress/e2e";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const url = (p) => p.split("/").map(encodeURIComponent).join("/");

// --- collect -----------------------------------------------------------
const cases = [];
for (const file of readdirSync(SPEC_DIR).filter((f) => f.endsWith(".cy.ts")).sort()) {
  const src = readFileSync(path.join(SPEC_DIR, file), "utf8");
  for (const m of src.matchAll(/\bit\("(([A-Z]+)-\d+) ([^"]+)"/g)) cases.push({ id: m[1], module: m[2], title: m[3], spec: file });
}
const run = existsSync("reports/results.json") ? JSON.parse(readFileSync("reports/results.json", "utf8")) : null;
const results = new Map((run?.tests ?? []).map((t) => [t.title.split(" ")[0], t]));

for (const c of cases) {
  const meta = CASES[c.id];
  if (!meta) throw new Error(`${c.id} is missing from scripts/catalogue.mjs`);
  [c.technique, c.type, c.priority, c.legacy = "", c.jira = ""] = meta;
  const dir = path.join("evidence", c.module, c.id);
  c.files = existsSync(dir) ? readdirSync(dir).sort() : [];
  c.steps = c.files.filter((f) => f.endsWith(".png")).map((f) => f.replace(/^\d+-|\.png$/g, "").replace(/-/g, " "));
  const r = results.get(c.id);
  c.state = r?.state ?? "not run";
  c.duration = r?.duration ?? null;
  c.attempts = r?.attempts ?? null;
}
const stale = Object.keys(CASES).filter((id) => !cases.some((c) => c.id === id));
if (stale.length) throw new Error(`catalogue.mjs lists cases that no spec defines: ${stale.join(", ")}`);

const passed = cases.filter((c) => c.state === "passed").length;
const failed = cases.filter((c) => c.state === "failed").length;
const shots = cases.reduce((n, c) => n + c.files.filter((f) => f.endsWith(".png")).length, 0);
const files = cases.reduce((n, c) => n + c.files.length, 0);
const when = run ? run.finishedAt.slice(0, 16).replace("T", " ") + " UTC" : "no run recorded";
const mark = (s) => (s === "passed" ? "✅ Pass" : s === "failed" ? "❌ Fail" : "⏳ " + s);
const byModule = Object.keys(MODULES).map((k) => ({ key: k, ...MODULES[k], cases: cases.filter((c) => c.module === k) }));

// --- evidence/README.md --------------------------------------------------
const summary = [
  "| Module | User story | Test case | Đạt | Ảnh evidence |",
  "|---|---|---|---|---|",
  ...byModule.map((m) => `| ${m.key} · ${m.vi} | ${m.story} | ${m.cases.length} | ${m.cases.filter((c) => c.state === "passed").length}/${m.cases.length} | ${m.cases.reduce((n, c) => n + c.files.length, 0)} |`),
  `| **Tổng** | | **${cases.length}** | **${passed}/${cases.length}** | **${files}** |`,
];
let md = `# Evidence kiểm thử\n\n> File này do \`npm run evidence\` sinh ra từ lần chạy gần nhất. Không sửa tay.\n\n`;
md += `Lần chạy: **${when}** · ${run?.browser ?? ""} · Cypress ${run?.cypress ?? ""} · ${passed}/${cases.length} đạt, ${failed} rớt · ${shots} ảnh chụp, ${files - shots} file JSON.\n\n`;
md += `**Cách đọc một ảnh.** Khung đỏ bao đúng phần tử mà bước đó vừa kiểm chứng. Nhãn đỏ ghi mã test case và số bước. Dải đen dưới đáy ghi mã, bước, tên test case và thời điểm chụp. Ảnh do lệnh \`cy.evidence()\` trong test tự chụp, không ai chỉnh tay.\n\n`;
md += `Xem dạng thư viện ảnh: mở [index.html](index.html) bằng trình duyệt.\n\n## Tổng hợp\n\n${summary.join("\n")}\n`;
for (const m of byModule) {
  md += `\n## ${m.key} · ${m.vi}\n\n| Mã | Test case | Kết quả | Evidence |\n|---|---|---|---|\n`;
  for (const c of m.cases) {
    const links = c.files.map((f, i) => `[${f.endsWith(".png") ? `bước ${i + 1}` : "json"}](${url(`${c.module}/${c.id}/${f}`)})`).join(" · ");
    md += `| ${c.id} | ${c.title} | ${mark(c.state)} | ${links || "-"} |\n`;
  }
}
writeFileSync("evidence/README.md", md);

// --- evidence/index.html -------------------------------------------------
const sections = byModule
  .map((m) => {
    const body = m.cases
      .map((c) => {
        const figs = c.files
          .map((f, i) => {
            const href = url(`${c.module}/${c.id}/${f}`);
            if (!f.endsWith(".png")) return `<a class="json" href="${href}">${esc(f)}</a>`;
            return `<figure><a href="${href}" target="_blank" rel="noopener"><img loading="lazy" src="${href}" alt="${c.id} step ${i + 1}"></a><figcaption><b>Step ${i + 1}</b> ${esc(c.steps[i] ?? "")}</figcaption></figure>`;
          })
          .join("");
        return `<article id="${c.id}"><header><span class="id">${c.id}</span><h3>${esc(c.title)}</h3><span class="state ${c.state.replace(" ", "-")}">${c.state}</span></header><p class="meta">${esc(c.technique)} · ${c.type === "P" ? "Positive" : "Negative"} · ${c.priority} · ${esc(c.spec)}${c.duration != null ? ` · ${(c.duration / 1000).toFixed(1)}s` : ""}</p><div class="grid">${figs}</div></article>`;
      })
      .join("\n");
    return `<section data-module="${m.key}"><h2>${m.key} <small>${esc(m.name)} · ${m.story}</small></h2>${body}</section>`;
  })
  .join("\n");

const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Test evidence · MiniShop</title>
<style>
:root{--bg:#fff;--fg:#18181b;--muted:#6b7280;--line:#e5e7eb;--chip:#f4f4f5;--red:#e11d1d;--ok:#0f6b5c}
@media (prefers-color-scheme:dark){:root{--bg:#0d0d0f;--fg:#f4f4f5;--muted:#a1a1aa;--line:#27272a;--chip:#1c1c20;--ok:#34d399}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:40px 16px 80px}
h1{font-size:clamp(1.6rem,4vw,2.3rem);letter-spacing:-.02em;margin:0 0 6px}
.lead{color:var(--muted);max-width:70ch;margin:0 0 22px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:22px}
.stat{border:1px solid var(--line);border-radius:10px;padding:14px 16px}.stat b{display:block;font-size:1.7rem;letter-spacing:-.02em}.stat span{color:var(--muted);font-size:.85rem}
nav{position:sticky;top:0;background:var(--bg);padding:10px 0;border-bottom:1px solid var(--line);display:flex;gap:8px;flex-wrap:wrap;z-index:5}
nav button{font:inherit;font-weight:600;font-size:.85rem;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--fg);cursor:pointer}
nav button[aria-pressed=true]{background:var(--fg);color:var(--bg);border-color:var(--fg)}
section{margin-top:40px}h2{font-size:1.3rem;margin:0 0 14px;border-left:4px solid var(--red);padding-left:10px}h2 small{font-weight:400;color:var(--muted);font-size:.9rem;margin-left:6px}
article{border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:16px}
article header{display:flex;align-items:center;gap:10px;flex-wrap:wrap}h3{font-size:1rem;margin:0;flex:1;min-width:200px}
.id{background:var(--red);color:#fff;font-weight:700;font-size:.78rem;padding:3px 8px;border-radius:5px}
.state{font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:3px 9px;border-radius:999px;background:var(--chip);color:var(--muted)}
.state.passed{color:var(--ok);border:1px solid var(--ok);background:transparent}.state.failed{color:#fff;background:var(--red)}
.meta{color:var(--muted);font-size:.83rem;margin:6px 0 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
figure{margin:0;border:1px solid var(--line);border-radius:8px;overflow:hidden}img{display:block;width:100%;height:auto}
figcaption{padding:8px 10px;font-size:.83rem;border-top:1px solid var(--line)}figcaption b{color:var(--red);margin-right:6px}
.json{display:inline-block;align-self:start;padding:8px 12px;border:1px dashed var(--line);border-radius:8px;color:var(--fg);font:500 .83rem ui-monospace,Menlo,monospace}
</style></head><body><div class="wrap">
<h1>Test evidence</h1>
<p class="lead">Ảnh chụp do bộ test Cypress tự sinh. Khung đỏ bao đúng phần tử vừa được kiểm chứng ở bước đó; bấm vào ảnh để xem cỡ thật.</p>
<div class="stats">
<div class="stat"><b>${cases.length}</b><span>test case</span></div>
<div class="stat"><b>${passed}/${cases.length}</b><span>đạt</span></div>
<div class="stat"><b>${shots}</b><span>ảnh có khung đỏ</span></div>
<div class="stat"><b>${run ? (run.totalDuration / 1000).toFixed(0) + "s" : "-"}</b><span>tổng thời gian chạy</span></div>
<div class="stat"><b>${esc(run?.finishedAt.slice(0, 10) ?? "-")}</b><span>${esc(run?.browser ?? "")}</span></div>
</div>
<!--links-->
<nav><button data-m="" aria-pressed="true">Tất cả</button>${byModule.map((m) => `<button data-m="${m.key}" aria-pressed="false">${m.key} (${m.cases.length})</button>`).join("")}</nav>
${sections}
</div>
<script>
document.querySelectorAll("nav button").forEach(function(b){b.addEventListener("click",function(){
  document.querySelectorAll("nav button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
  document.querySelectorAll("section").forEach(function(s){s.hidden=b.dataset.m!==""&&s.dataset.module!==b.dataset.m});
})});
</script></body></html>
`;
writeFileSync("evidence/index.html", html);

// --- docs/test-cases.md --------------------------------------------------
mkdirSync("docs", { recursive: true });
let tc = `# Danh mục test case\n\n> Sinh tự động bằng \`npm run evidence\` từ file test, \`scripts/catalogue.mjs\` và lần chạy gần nhất (${when}).\n\n`;
tc += `Tổng: **${cases.length}** test case, ${cases.filter((c) => c.type === "P").length} positive và ${cases.filter((c) => c.type === "N").length} negative. Kết quả: **${passed} đạt, ${failed} rớt**.\n\n`;
const techCount = {};
for (const c of cases) techCount[c.technique] = (techCount[c.technique] ?? 0) + 1;
tc += `| Kỹ thuật thiết kế | Số test case |\n|---|---|\n${Object.entries(techCount).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join("\n")}\n`;
tc += `\n**Tiền điều kiện chung.** Trước mỗi test case, dữ liệu được đưa về trạng thái gốc bằng \`POST /api/test/reset\` (12 sản phẩm, 3 tài khoản, không có đơn hàng), nên các test case không phụ thuộc nhau.\n\n`;
tc += `**Cột "Điểm kiểm chứng"** liệt kê những gì test đã assert và chụp lại làm evidence, theo thứ tự.\n`;
for (const m of byModule) {
  tc += `\n## ${m.key} · ${m.vi} (${m.story})\n\n| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |\n|---|---|---|---|---|---|---|\n`;
  for (const c of m.cases) {
    const checks = c.steps.length ? c.steps.map((s, i) => `${i + 1}. ${s}`).join("<br>") : c.files.map((f) => `\`${f}\``).join("<br>");
    tc += `| ${c.id}${c.legacy ? `<br>(${c.legacy})` : ""} | ${c.title} | ${c.technique} | ${c.type === "P" ? "Positive" : "Negative"} | ${c.priority} | ${checks} | ${mark(c.state)} |\n`;
  }
}
writeFileSync("docs/test-cases.md", tc);

// --- docs/traceability-matrix.md ----------------------------------------
let tm = `# Ma trận truy vết\n\n> Sinh tự động bằng \`npm run evidence\`. Lần chạy: ${when}.\n\nMỗi dòng nối một yêu cầu (user story) với test case, file test tự động, thư mục evidence và kết quả. Cột Jira để trống nghĩa là issue chưa được tạo; import \`docs/jira-import.csv\` để tạo.\n\n`;
tm += `| User story | Jira | Test case | Mã cũ | File test | Evidence | Kết quả |\n|---|---|---|---|---|---|---|\n`;
for (const m of byModule) for (const c of m.cases) tm += `| ${m.story} ${m.name} | ${c.jira || m.jira || "-"} | ${c.id} ${c.title} | ${c.legacy || "-"} | \`cypress/e2e/${c.spec}\` | [${c.files.length} file](../evidence/${c.module}/${c.id}/) | ${mark(c.state)} |\n`;
tm += `\n## Độ phủ theo user story\n\n| User story | Số test case | Đạt | Positive | Negative |\n|---|---|---|---|---|\n`;
for (const m of byModule) tm += `| ${m.story} ${m.name} | ${m.cases.length} | ${m.cases.filter((c) => c.state === "passed").length} | ${m.cases.filter((c) => c.type === "P").length} | ${m.cases.filter((c) => c.type === "N").length} |\n`;
writeFileSync("docs/traceability-matrix.md", tm);

// --- docs/jira-import.csv ------------------------------------------------
// Only what Jira does not have yet: the new stories and their test cases,
// plus the new cases under the four stories that already exist (SEM-2..5).
const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
const rows = [["Issue Id", "Parent Id", "Parent", "Issue Type", "Summary", "Description", "Priority", "Labels"]];
let n = 100;
for (const m of byModule) {
  let storyId = "";
  if (!m.jira) {
    storyId = String(n++);
    rows.push([storyId, "", "SEM-1", "Story", `${m.story} - ${m.name}`, `${m.vi}. Automated in cypress/e2e/${m.spec}.`, "High", "automation"]);
  }
  for (const c of m.cases.filter((c) => !c.jira)) {
    const desc = `Technique: ${c.technique}\nType: ${c.type === "P" ? "Positive" : "Negative"}\nAutomated: cypress/e2e/${c.spec}\nCheckpoints:\n${c.steps.map((s, i) => `${i + 1}. ${s}`).join("\n") || "- see JSON evidence"}\nEvidence: evidence/${c.module}/${c.id}/\nLast result: ${c.state}`;
    rows.push([String(n++), storyId, storyId ? "" : m.jira, "Sub-task", `${c.id} - ${c.title}`, desc, c.priority, "automation regression"]);
  }
}
writeFileSync("docs/jira-import.csv", rows.map((r) => r.map(q).join(",")).join("\n") + "\n");

console.log(`evidence: ${cases.length} cases, ${passed} passed, ${failed} failed, ${shots} screenshots, ${rows.length - 1} Jira rows`);
