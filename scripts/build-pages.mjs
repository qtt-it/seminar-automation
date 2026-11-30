// Builds the static site published to GitHub Pages:
// evidence screenshots grouped by test case, plus the full Playwright report.
import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const SITE = 'site';
const EVIDENCE = 'evidence';
const REPORT = 'playwright-report';

const CASES = {
  ATS7: 'Login with valid credentials',
  ATS8: 'Login is rejected when the password is wrong',
  ATS8b: 'Login is rejected for an unknown user',
  ATS9: 'Product list shows all six items',
  ATS12: 'Adding products updates the cart badge',
  ATS15: 'Checkout completes end to end',
};
const ORDER = Object.keys(CASES);

function parse(file) {
  const base = path.basename(file, path.extname(file));
  const m = base.match(/^(ATS\d+b?)-(\d+)-(.*)$/);
  return m ? { id: m[1], step: Number(m[2]), label: m[3] } : { id: base, step: 0, label: base };
}

await rm(SITE, { recursive: true, force: true });
await mkdir(SITE, { recursive: true });

const groups = new Map();
if (existsSync(EVIDENCE)) {
  const files = (await readdir(EVIDENCE)).filter((f) => /\.(png|jpe?g)$/i.test(f));
  for (const f of files) {
    const info = parse(f);
    if (!groups.has(info.id)) groups.set(info.id, []);
    groups.get(info.id).push({ ...info, file: f });
  }
  for (const list of groups.values()) list.sort((a, b) => a.step - b.step);
  await cp(EVIDENCE, path.join(SITE, EVIDENCE), { recursive: true });
}
if (existsSync(REPORT)) {
  await cp(REPORT, path.join(SITE, 'report'), { recursive: true });
}

const ids = [...groups.keys()].sort((a, b) => {
  const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});

const sections = ids
  .map((id) => {
    const shots = groups.get(id);
    const steps = shots
      .map(
        (s) => `        <figure>
          <figcaption><span class="step">Step ${s.step}</span> ${s.label}</figcaption>
          <a href="${EVIDENCE}/${encodeURIComponent(s.file)}" target="_blank" rel="noopener"><img src="${EVIDENCE}/${encodeURIComponent(s.file)}" alt="${id} step ${s.step}" loading="lazy"></a>
        </figure>`
      )
      .join('\n');
    return `    <section>
      <h2><span class="id">${id}</span> ${CASES[id] ?? ''}</h2>
      <p class="count">${shots.length} screenshot${shots.length === 1 ? '' : 's'}</p>
      <div class="grid">
${steps}
      </div>
    </section>`;
  })
  .join('\n');

const total = [...groups.values()].reduce((n, l) => n + l.length, 0);

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Test Evidence</title>
<style>
  :root { --bg:#fff; --fg:#18181b; --muted:#71717a; --line:#e4e4e7; --accent:#dc2626; --chip:#f4f4f5; }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) { --bg:#0b0b0d; --fg:#f4f4f5; --muted:#a1a1aa; --line:#27272a; --chip:#1c1c20; }
  }
  :root[data-theme="dark"] { --bg:#0b0b0d; --fg:#f4f4f5; --muted:#a1a1aa; --line:#27272a; --chip:#1c1c20; }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--bg); color:var(--fg); font:16px/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; }
  .wrap { max-width:1100px; margin:0 auto; padding:48px 16px 80px; }
  h1 { font-size:clamp(1.6rem,4vw,2.2rem); margin:0 0 8px; letter-spacing:-0.02em; }
  p.lead { color:var(--muted); margin:0 0 24px; }
  .bar { display:flex; gap:12px; flex-wrap:wrap; margin-bottom:44px; }
  .bar a { padding:10px 16px; border:1px solid var(--line); border-radius:8px; color:var(--fg); text-decoration:none; font-weight:500; }
  .bar a:hover { border-color:var(--accent); }
  section { margin-bottom:56px; }
  h2 { font-size:1.15rem; margin:0 0 4px; display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
  .id { padding:3px 9px; border-radius:6px; background:var(--accent); color:#fff; font-size:0.8rem; font-weight:700; letter-spacing:0.02em; }
  .count { color:var(--muted); font-size:0.85rem; margin:0 0 18px; }
  .grid { display:grid; gap:22px; }
  figure { margin:0; border:1px solid var(--line); border-radius:10px; overflow:hidden; }
  figcaption { padding:11px 14px; border-bottom:1px solid var(--line); font-size:0.92rem; }
  .step { display:inline-block; margin-right:8px; padding:2px 8px; border-radius:5px; background:var(--chip); color:var(--muted); font-size:0.76rem; font-weight:600; }
  img { display:block; width:100%; height:auto; }
  footer { margin-top:40px; color:var(--muted); font-size:0.88rem; border-top:1px solid var(--line); padding-top:20px; }
  .empty { padding:32px; border:1px dashed var(--line); border-radius:10px; color:var(--muted); }
</style>
</head>
<body>
  <div class="wrap">
    <h1>Automated test evidence</h1>
    <p class="lead">Playwright drives the demo shop end to end. Every step is captured as a full-page screenshot with a red box around the element being verified.</p>
    <div class="bar">
      <a href="report/index.html">Full Playwright report</a>
      <a href="https://github.com/qtt-it/seminar-automation">Source repository</a>
    </div>
${sections || '    <div class="empty">No evidence screenshots were produced in this run.</div>'}
    <footer>${ids.length} test case${ids.length === 1 ? '' : 's'}, ${total} screenshot${total === 1 ? '' : 's'}. Generated ${new Date().toISOString().slice(0, 10)} from the latest run on <code>main</code>.</footer>
  </div>
</body>
</html>
`;

await writeFile(path.join(SITE, 'index.html'), html, 'utf8');
await writeFile(path.join(SITE, '.nojekyll'), '', 'utf8');
console.log(`site built: ${ids.length} case(s), ${total} screenshot(s), report ${existsSync(REPORT) ? 'included' : 'missing'}`);
