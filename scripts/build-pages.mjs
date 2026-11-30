// Builds the static site published to GitHub Pages:
// an evidence gallery plus the full Playwright HTML report.
import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const SITE = 'site';
const EVIDENCE = 'evidence';
const REPORT = 'playwright-report';

const CASES = {
  'ATS7': 'Login with valid credentials',
  'ATS8': 'Login with wrong password is rejected',
  'ATS9': 'Product list shows all six items',
  'ATS12': 'Adding a product updates the cart badge',
  'ATS15': 'Checkout completes end to end',
};

function describe(file) {
  const id = path.basename(file, path.extname(file)).split(/[-_ ]/)[0].toUpperCase();
  return { id, title: CASES[id] ?? path.basename(file, path.extname(file)) };
}

await rm(SITE, { recursive: true, force: true });
await mkdir(SITE, { recursive: true });

let shots = [];
if (existsSync(EVIDENCE)) {
  const files = await readdir(EVIDENCE);
  shots = files.filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
  await cp(EVIDENCE, path.join(SITE, EVIDENCE), { recursive: true });
}
if (existsSync(REPORT)) {
  await cp(REPORT, path.join(SITE, 'report'), { recursive: true });
}

const cards = shots
  .map((f) => {
    const { id, title } = describe(f);
    return `      <figure>
        <figcaption><span class="id">${id}</span> ${title}</figcaption>
        <a href="${EVIDENCE}/${f}" target="_blank" rel="noopener"><img src="${EVIDENCE}/${f}" alt="${id} evidence" loading="lazy"></a>
      </figure>`;
  })
  .join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Test Evidence</title>
<style>
  :root { --bg:#ffffff; --fg:#18181b; --muted:#71717a; --line:#e4e4e7; --accent:#dc2626; }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) { --bg:#0b0b0d; --fg:#f4f4f5; --muted:#a1a1aa; --line:#27272a; }
  }
  :root[data-theme="dark"] { --bg:#0b0b0d; --fg:#f4f4f5; --muted:#a1a1aa; --line:#27272a; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--fg); font:16px/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; }
  .wrap { max-width:1100px; margin:0 auto; padding:48px 16px 80px; }
  h1 { font-size:clamp(1.6rem,4vw,2.2rem); margin:0 0 8px; letter-spacing:-0.02em; }
  p.lead { color:var(--muted); margin:0 0 28px; }
  .bar { display:flex; gap:12px; flex-wrap:wrap; margin-bottom:40px; }
  .bar a { display:inline-block; padding:10px 16px; border:1px solid var(--line); border-radius:8px; color:var(--fg); text-decoration:none; font-weight:500; }
  .bar a:hover { border-color:var(--accent); }
  .grid { display:grid; gap:28px; }
  figure { margin:0; border:1px solid var(--line); border-radius:10px; overflow:hidden; }
  figcaption { padding:12px 14px; border-bottom:1px solid var(--line); font-size:0.95rem; }
  .id { display:inline-block; margin-right:8px; padding:2px 8px; border-radius:5px; background:var(--accent); color:#fff; font-size:0.78rem; font-weight:600; letter-spacing:0.02em; }
  img { display:block; width:100%; height:auto; }
  footer { margin-top:56px; color:var(--muted); font-size:0.88rem; border-top:1px solid var(--line); padding-top:20px; }
  .empty { padding:32px; border:1px dashed var(--line); border-radius:10px; color:var(--muted); }
</style>
</head>
<body>
  <div class="wrap">
    <h1>Automated test evidence</h1>
    <p class="lead">Playwright end-to-end runs against the demo shop. Each screenshot marks the verified area with a red box.</p>
    <div class="bar">
      <a href="report/index.html">Full Playwright report</a>
      <a href="https://github.com/qtt-it/seminar-automation">Source repository</a>
    </div>
    <div class="grid">
${cards || '      <div class="empty">No evidence screenshots were produced in this run.</div>'}
    </div>
    <footer>Generated on ${new Date().toISOString().slice(0, 10)} from the latest run on <code>main</code>.</footer>
  </div>
</body>
</html>
`;

await writeFile(path.join(SITE, 'index.html'), html, 'utf8');
await writeFile(path.join(SITE, '.nojekyll'), '', 'utf8');
console.log(`site built: ${shots.length} evidence image(s), report ${existsSync(REPORT) ? 'included' : 'missing'}`);
