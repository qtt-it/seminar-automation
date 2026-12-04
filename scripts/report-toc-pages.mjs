// Prints {headingId: pageNumber} for the report PDF, by finding the page whose
// text has the heading alone on a line.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const pdf = process.argv[2];
const headings = JSON.parse(readFileSync("docs/data/report-headings.json", "utf8"));
const pages = execFileSync("pdftotext", ["-layout", pdf, "-"], { encoding: "utf8", maxBuffer: 64 * 2 ** 20 }).split("\f");
const norm = (s) => s.normalize("NFC").replace(/\s+/g, " ").trim();
const out = {};
for (const h of headings) {
  const want = norm(h.title);
  const hits = pages.map((t, i) => (t.split("\n").some((line) => norm(line) === want) ? i + 1 : 0)).filter(Boolean);
  if (!hits.length) throw new Error(`heading not found in PDF: ${h.title}`);
  // The contents page repeats every title (without a number on the first pass),
  // so body headings take the last match; the abstract comes before the contents.
  out[h.id] = h.id === "abs" ? hits[0] : hits[hits.length - 1];
}
console.log(JSON.stringify(out, null, 2));
