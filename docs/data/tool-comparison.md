# Tool comparison: measured results

Measured 2026-12-04 on Apple M2 Pro, 12 cores, 16 GB RAM, darwin 24.3.0, Node v25.4.0.

Each tool runs the same 3 scenarios headless in Chrome/Chromium against the same local server. Time is wall clock for the whole command (browser start-up included), 5 runs, median reported.

| Tool | Version | Lines of code | Explicit waits | Median time (s) | Min-max (s) | Failed runs |
|---|---|---|---|---|---|---|
| Selenium WebDriver | 4.51.0 | 66 | 6 | 1.98 | 1.63-2.89 | 0/5 |
| Cypress | 16.5.0 | 36 | 0 | 5 | 4.91-5.93 | 0/5 |
| Playwright | 1.65.1 | 36 | 0 | 1.89 | 1.87-2.27 | 0/5 |
