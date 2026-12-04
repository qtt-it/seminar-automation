#!/bin/sh
# Report HTML -> PDF with Chrome, in two passes so the table of contents
# carries real page numbers: pass 1 finds the page of each heading, pass 2 prints them.
set -e
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="nop-bai/22503634_QuanTrungThanh_BaoCao_Seminar_KTPM.pdf"
mkdir -p nop-bai
print() { "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$OUT" "file://$PWD/docs/bao-cao.html" 2>/dev/null; }
node scripts/build-report.mjs
print
node scripts/report-toc-pages.mjs "$OUT" > docs/data/report-toc-pages.json
node scripts/build-report.mjs docs/data/report-toc-pages.json
print
node scripts/report-toc-pages.mjs "$OUT" > docs/data/report-toc-pages.check.json
cmp -s docs/data/report-toc-pages.json docs/data/report-toc-pages.check.json && echo "TOC page numbers are stable" || { echo "TOC page numbers moved between passes"; exit 1; }
rm docs/data/report-toc-pages.check.json
pdfinfo "$OUT" | grep Pages
